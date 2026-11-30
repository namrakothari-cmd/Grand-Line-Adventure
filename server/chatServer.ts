import type { Server as HttpServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import {
  ChatFaction,
  ChatMessage,
  ChatRoom,
  ChatUser,
  ClientChatEvent,
  ServerChatEvent,
  getDmTargetKey,
  getRoomTargetKey,
} from '../src/types/chat.ts';

interface InternalRoom {
  id: string;
  name: string;
  description: string;
  isPrivate: boolean;
  inviteCode?: string;
  createdBy: string;
  createdAt: number;
  members: Set<string>;
}

const MAX_MESSAGES_PER_TARGET = 200;
const MAX_MESSAGE_LENGTH = 2000;

function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function attachChatWebSocketServer(httpServer: HttpServer) {
  const wss = new WebSocketServer({
    server: httpServer,
    path: '/ws/chat',
  });

  // Authoritative Server State
  const users = new Map<string, ChatUser>();
  const userSockets = new Map<string, Set<WebSocket>>();
  const socketToUser = new Map<WebSocket, string>();
  const rooms = new Map<string, InternalRoom>();
  const messagesByTarget = new Map<string, ChatMessage[]>();

  // Seed default Public Channels (Empty initial messages or welcome system banner; real user chat only!)
  const defaultPublicRooms: Array<{ id: string; name: string; description: string }> = [
    {
      id: 'general',
      name: 'Grand Line Tavern',
      description: 'Open public lounge for all pirates, marines, and travelers across the seas.',
    },
    {
      id: 'egghead-lore',
      name: 'Egghead & Elbaf Deck',
      description: 'Public discussion on latest manga chapters, theories, and Devil Fruits.',
    },
    {
      id: 'fleet-recruitment',
      name: 'Fleet & Crew Board',
      description: 'Public channel for forming crews, alliances, and Colosseum challenges.',
    },
  ];

  const now = Date.now();
  for (const r of defaultPublicRooms) {
    rooms.set(r.id, {
      id: r.id,
      name: r.name,
      description: r.description,
      isPrivate: false,
      createdBy: 'system',
      createdAt: now,
      members: new Set<string>(),
    });
    messagesByTarget.set(getRoomTargetKey(r.id), []);
  }

  function sendToSocket(ws: WebSocket, event: ServerChatEvent) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(event));
    }
  }

  function sendToUser(userId: string, event: ServerChatEvent) {
    const sockets = userSockets.get(userId);
    if (!sockets) return;
    for (const ws of sockets) {
      sendToSocket(ws, event);
    }
  }

  function broadcastToAll(event: ServerChatEvent) {
    for (const ws of wss.clients) {
      sendToSocket(ws, event);
    }
  }

  function broadcastToRoom(roomId: string, event: ServerChatEvent) {
    const room = rooms.get(roomId);
    if (!room) return;
    if (!room.isPrivate) {
      broadcastToAll(event);
      return;
    }
    // Strictly deliver private room events only to authorized members
    for (const memberId of room.members) {
      sendToUser(memberId, event);
    }
  }

  function toPublicRoomView(room: InternalRoom, forUserId?: string): ChatRoom {
    const isMember = forUserId ? room.members.has(forUserId) : false;
    return {
      id: room.id,
      name: room.name,
      description: room.description,
      isPrivate: room.isPrivate,
      inviteCode: room.isPrivate && isMember ? room.inviteCode : undefined,
      createdBy: room.createdBy,
      createdAt: room.createdAt,
      memberCount: room.isPrivate ? room.members.size : getOnlineUsersList().length,
      memberIds: room.isPrivate && isMember ? Array.from(room.members) : undefined,
    };
  }

  function getOnlineUsersList(): ChatUser[] {
    return Array.from(users.values()).sort((a, b) => {
      if (a.online !== b.online) return a.online ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  }

  function getAccessibleStateForUser(userId: string) {
    const publicRooms: ChatRoom[] = [];
    const privateRooms: ChatRoom[] = [];
    const accessibleMessages: Record<string, ChatMessage[]> = {};

    for (const room of rooms.values()) {
      const targetKey = getRoomTargetKey(room.id);
      if (!room.isPrivate) {
        publicRooms.push(toPublicRoomView(room, userId));
        accessibleMessages[targetKey] = messagesByTarget.get(targetKey) || [];
      } else if (room.members.has(userId)) {
        privateRooms.push(toPublicRoomView(room, userId));
        accessibleMessages[targetKey] = messagesByTarget.get(targetKey) || [];
      }
    }

    // Include DM threads belonging strictly to this user
    for (const [targetKey, msgs] of messagesByTarget.entries()) {
      if (targetKey.startsWith('dm:')) {
        const parts = targetKey.split(':');
        if (parts.length === 3 && (parts[1] === userId || parts[2] === userId)) {
          accessibleMessages[targetKey] = msgs;
        }
      }
    }

    return {
      publicRooms,
      privateRooms,
      messagesByTarget: accessibleMessages,
    };
  }

  function sanitizeFaction(f: unknown): ChatFaction {
    const valid: ChatFaction[] = ['Pirates', 'Marines', 'Revolutionaries', 'Bounty Hunters', 'Explorer'];
    return valid.includes(f as ChatFaction) ? (f as ChatFaction) : 'Pirates';
  }

  function sanitizeColor(c: unknown): string {
    if (typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c)) return c;
    return '#f59e0b';
  }

  function appendMessage(targetKey: string, msg: ChatMessage): boolean {
    const list = messagesByTarget.get(targetKey) || [];
    // Idempotency guard: prevent duplicate messages with same ID
    if (list.some((m) => m.id === msg.id)) {
      return false;
    }
    list.push(msg);
    if (list.length > MAX_MESSAGES_PER_TARGET) {
      list.splice(0, list.length - MAX_MESSAGES_PER_TARGET);
    }
    messagesByTarget.set(targetKey, list);
    return true;
  }

  // Heartbeat to prune dead WebSocket connections
  const aliveMap = new WeakMap<WebSocket, boolean>();
  const heartbeatInterval = setInterval(() => {
    for (const ws of wss.clients) {
      if (aliveMap.get(ws) === false) {
        ws.terminate();
        continue;
      }
      aliveMap.set(ws, false);
      ws.ping();
    }
  }, 25000);

  wss.on('close', () => {
    clearInterval(heartbeatInterval);
  });

  wss.on('connection', (ws: WebSocket) => {
    aliveMap.set(ws, true);
    ws.on('pong', () => aliveMap.set(ws, true));

    ws.on('message', (rawData) => {
      let event: ClientChatEvent;
      try {
        event = JSON.parse(rawData.toString()) as ClientChatEvent;
      } catch {
        return;
      }

      if (!event || typeof event.type !== 'string') return;

      if (event.type === 'auth:join') {
        const rawId = typeof event.payload?.userId === 'string' ? event.payload.userId.trim() : '';
        if (!rawId || rawId.length > 80) return;

        const cleanName = (event.payload.name || 'Sailor').trim().slice(0, 28) || 'Sailor';
        const cleanAvatar = (event.payload.avatar || '🏴‍☠️').trim().slice(0, 8) || '🏴‍☠️';
        const faction = sanitizeFaction(event.payload.faction);
        const color = sanitizeColor(event.payload.color);

        const existing = users.get(rawId);
        const userObj: ChatUser = {
          id: rawId,
          name: cleanName,
          avatar: cleanAvatar,
          faction,
          color,
          online: true,
          lastSeen: Date.now(),
        };

        users.set(rawId, existing ? { ...existing, ...userObj, online: true } : userObj);
        socketToUser.set(ws, rawId);

        let socketSet = userSockets.get(rawId);
        if (!socketSet) {
          socketSet = new Set();
          userSockets.set(rawId, socketSet);
        }
        socketSet.add(ws);

        // Send full authoritative initial sync to connecting client
        const state = getAccessibleStateForUser(rawId);
        sendToSocket(ws, {
          type: 'state:sync',
          payload: {
            self: users.get(rawId)!,
            users: getOnlineUsersList(),
            publicRooms: state.publicRooms,
            privateRooms: state.privateRooms,
            messagesByTarget: state.messagesByTarget,
          },
        });

        // Notify everyone of updated user list
        broadcastToAll({
          type: 'users:updated',
          payload: { users: getOnlineUsersList() },
        });
        return;
      }

      // All subsequent events require authenticated userId
      const userId = socketToUser.get(ws);
      if (!userId) return;
      const currentUser = users.get(userId);
      if (!currentUser) return;

      if (event.type === 'user:update') {
        const cleanName = (event.payload.name || currentUser.name).trim().slice(0, 28) || currentUser.name;
        const cleanAvatar = (event.payload.avatar || currentUser.avatar).trim().slice(0, 8) || currentUser.avatar;
        const updatedUser: ChatUser = {
          ...currentUser,
          name: cleanName,
          avatar: cleanAvatar,
          faction: sanitizeFaction(event.payload.faction),
          color: sanitizeColor(event.payload.color),
          lastSeen: Date.now(),
        };
        users.set(userId, updatedUser);

        broadcastToAll({
          type: 'users:updated',
          payload: { users: getOnlineUsersList() },
        });
        return;
      }

      if (event.type === 'room:create') {
        const rawName = (event.payload.name || '').trim().slice(0, 40);
        if (!rawName) {
          sendToSocket(ws, {
            type: 'room:error',
            payload: { message: 'Room name is required.' },
          });
          return;
        }

        const isPrivate = Boolean(event.payload.isPrivate);
        const description = (event.payload.description || '').trim().slice(0, 140) ||
          (isPrivate ? 'Private invite-only channel.' : 'Public community channel.');
        const roomId = `${isPrivate ? 'priv' : 'pub'}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        const customCode = typeof event.payload.passcode === 'string'
          ? event.payload.passcode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 16)
          : '';
        const inviteCode = isPrivate ? (customCode.length >= 3 ? customCode : generateInviteCode()) : undefined;

        const newRoom: InternalRoom = {
          id: roomId,
          name: rawName,
          description,
          isPrivate,
          inviteCode,
          createdBy: userId,
          createdAt: Date.now(),
          members: isPrivate ? new Set([userId]) : new Set(),
        };

        rooms.set(roomId, newRoom);
        messagesByTarget.set(getRoomTargetKey(roomId), []);

        if (isPrivate) {
          // Only creator learns about private room
          sendToUser(userId, {
            type: 'room:created',
            payload: { room: toPublicRoomView(newRoom, userId) },
          });
        } else {
          broadcastToAll({
            type: 'room:created',
            payload: { room: toPublicRoomView(newRoom) },
          });
        }
        return;
      }

      if (event.type === 'room:join') {
        const requestedCode = (event.payload.inviteCode || '').trim().toUpperCase();
        const requestedId = (event.payload.roomId || '').trim();

        let targetRoom: InternalRoom | undefined;
        if (requestedId && rooms.has(requestedId)) {
          targetRoom = rooms.get(requestedId);
        } else if (requestedCode) {
          for (const r of rooms.values()) {
            if (r.isPrivate && r.inviteCode === requestedCode) {
              targetRoom = r;
              break;
            }
          }
        }

        if (!targetRoom) {
          sendToSocket(ws, {
            type: 'room:error',
            payload: { message: 'No room matched that invite code.' },
          });
          return;
        }

        if (targetRoom.isPrivate) {
          const alreadyMember = targetRoom.members.has(userId);
          if (!alreadyMember && targetRoom.inviteCode !== requestedCode) {
            sendToSocket(ws, {
              type: 'room:error',
              payload: { message: 'Invalid room passcode.' },
            });
            return;
          }
          targetRoom.members.add(userId);
        }

        const targetKey = getRoomTargetKey(targetRoom.id);
        const roomMsgs = messagesByTarget.get(targetKey) || [];
        const roomView = toPublicRoomView(targetRoom, userId);

        sendToUser(userId, {
          type: 'room:joined',
          payload: {
            room: roomView,
            messages: roomMsgs,
          },
        });

        // Update member list for other private room members
        if (targetRoom.isPrivate) {
          for (const mId of targetRoom.members) {
            if (mId !== userId) {
              sendToUser(mId, {
                type: 'room:joined',
                payload: {
                  room: toPublicRoomView(targetRoom, mId),
                  messages: roomMsgs,
                },
              });
            }
          }
        }
        return;
      }

      if (event.type === 'room:leave') {
        const room = rooms.get(event.payload.roomId);
        if (room && room.isPrivate && room.members.has(userId)) {
          room.members.delete(userId);
          sendToUser(userId, {
            type: 'room:left',
            payload: { roomId: room.id },
          });
        }
        return;
      }

      if (event.type === 'dm:open') {
        const peerId = (event.payload.peerId || '').trim();
        if (!peerId || peerId === userId) return;
        const targetKey = getDmTargetKey(userId, peerId);
        const msgs = messagesByTarget.get(targetKey) || [];
        sendToSocket(ws, {
          type: 'dm:history',
          payload: {
            targetKey,
            peer: users.get(peerId) || null,
            messages: msgs,
          },
        });
        return;
      }

      if (event.type === 'message:send') {
        const rawText = typeof event.payload.text === 'string' ? event.payload.text.trim() : '';
        if (!rawText || rawText.length > MAX_MESSAGE_LENGTH) return;
        const msgId = typeof event.payload.id === 'string' && event.payload.id.trim()
          ? event.payload.id.trim()
          : `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

        if (event.payload.targetType === 'room') {
          const roomId = (event.payload.roomId || '').trim();
          const room = rooms.get(roomId);
          if (!room) return;
          if (room.isPrivate && !room.members.has(userId)) {
            sendToSocket(ws, {
              type: 'room:error',
              payload: { message: 'You do not have access to this private room.' },
            });
            return;
          }

          const targetKey = getRoomTargetKey(room.id);
          const message: ChatMessage = {
            id: msgId,
            targetKey,
            targetType: 'room',
            senderId: currentUser.id,
            senderName: currentUser.name,
            senderAvatar: currentUser.avatar,
            senderFaction: currentUser.faction,
            senderColor: currentUser.color,
            text: rawText,
            timestamp: Date.now(),
          };

          if (appendMessage(targetKey, message)) {
            broadcastToRoom(room.id, {
              type: 'message:created',
              payload: { targetKey, message },
            });
          }
          return;
        }

        if (event.payload.targetType === 'dm') {
          const peerId = (event.payload.peerId || '').trim();
          if (!peerId || peerId === userId) return;
          if (!users.has(peerId)) {
            sendToSocket(ws, {
              type: 'room:error',
              payload: { message: 'Recipient user was not found.' },
            });
            return;
          }

          const targetKey = getDmTargetKey(userId, peerId);
          const message: ChatMessage = {
            id: msgId,
            targetKey,
            targetType: 'dm',
            senderId: currentUser.id,
            senderName: currentUser.name,
            senderAvatar: currentUser.avatar,
            senderFaction: currentUser.faction,
            senderColor: currentUser.color,
            text: rawText,
            timestamp: Date.now(),
          };

          if (appendMessage(targetKey, message)) {
            // Strictly send private DM only to sender and recipient
            sendToUser(userId, {
              type: 'message:created',
              payload: { targetKey, message },
            });
            sendToUser(peerId, {
              type: 'message:created',
              payload: { targetKey, message },
            });
          }
          return;
        }
      }

      if (event.type === 'typing:update') {
        const isTyping = Boolean(event.payload.isTyping);
        if (event.payload.targetType === 'room') {
          const roomId = (event.payload.roomId || '').trim();
          const room = rooms.get(roomId);
          if (!room) return;
          if (room.isPrivate && !room.members.has(userId)) return;

          const targetKey = getRoomTargetKey(room.id);
          broadcastToRoom(room.id, {
            type: 'typing:changed',
            payload: {
              targetKey,
              userId: currentUser.id,
              userName: currentUser.name,
              isTyping,
            },
          });
        } else if (event.payload.targetType === 'dm') {
          const peerId = (event.payload.peerId || '').trim();
          if (!peerId || peerId === userId) return;
          const targetKey = getDmTargetKey(userId, peerId);
          sendToUser(peerId, {
            type: 'typing:changed',
            payload: {
              targetKey,
              userId: currentUser.id,
              userName: currentUser.name,
              isTyping,
            },
          });
        }
      }
    });

    ws.on('close', () => {
      const userId = socketToUser.get(ws);
      socketToUser.delete(ws);
      if (!userId) return;

      const set = userSockets.get(userId);
      if (set) {
        set.delete(ws);
        if (set.size === 0) {
          userSockets.delete(userId);
          const u = users.get(userId);
          if (u) {
            users.set(userId, { ...u, online: false, lastSeen: Date.now() });
          }
          broadcastToAll({
            type: 'users:updated',
            payload: { users: getOnlineUsersList() },
          });
        }
      }
    });
  });

  return wss;
}
