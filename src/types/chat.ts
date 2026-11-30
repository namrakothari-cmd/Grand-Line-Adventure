export type ChatFaction = 'Pirates' | 'Marines' | 'Revolutionaries' | 'Bounty Hunters' | 'Explorer';

export interface ChatUser {
  id: string;
  name: string;
  avatar: string;
  faction: ChatFaction;
  color: string;
  online: boolean;
  lastSeen: number;
}

export interface ChatRoom {
  id: string;
  name: string;
  description: string;
  isPrivate: boolean;
  inviteCode?: string; // Only exposed to authorized members/creator of private rooms
  createdBy: string;
  createdAt: number;
  memberCount: number;
  memberIds?: string[]; // Populated for private rooms
}

export interface ChatMessage {
  id: string;
  targetKey: string;
  targetType: 'room' | 'dm';
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderFaction: ChatFaction;
  senderColor: string;
  text: string;
  timestamp: number;
  edited?: boolean;
}

export type ChatTarget =
  | { type: 'room'; roomId: string }
  | { type: 'dm'; peerId: string };

export function getDmTargetKey(userIdA: string, userIdB: string): string {
  return userIdA < userIdB ? `dm:${userIdA}:${userIdB}` : `dm:${userIdB}:${userIdA}`;
}

export function getRoomTargetKey(roomId: string): string {
  return `room:${roomId}`;
}

export function getTargetKey(target: ChatTarget, selfId: string): string {
  if (target.type === 'room') return getRoomTargetKey(target.roomId);
  return getDmTargetKey(selfId, target.peerId);
}

// Client -> Server WebSocket Events
export type ClientChatEvent =
  | {
      type: 'auth:join';
      payload: {
        userId: string;
        name: string;
        avatar: string;
        faction: ChatFaction;
        color: string;
      };
    }
  | {
      type: 'user:update';
      payload: {
        name: string;
        avatar: string;
        faction: ChatFaction;
        color: string;
      };
    }
  | {
      type: 'room:create';
      payload: {
        name: string;
        description: string;
        isPrivate: boolean;
        passcode?: string;
      };
    }
  | {
      type: 'room:join';
      payload: {
        roomId?: string;
        inviteCode?: string;
      };
    }
  | {
      type: 'room:leave';
      payload: {
        roomId: string;
      };
    }
  | {
      type: 'dm:open';
      payload: {
        peerId: string;
      };
    }
  | {
      type: 'message:send';
      payload: {
        id: string;
        targetType: 'room' | 'dm';
        roomId?: string;
        peerId?: string;
        text: string;
      };
    }
  | {
      type: 'typing:update';
      payload: {
        targetType: 'room' | 'dm';
        roomId?: string;
        peerId?: string;
        isTyping: boolean;
      };
    };

// Server -> Client WebSocket Events
export type ServerChatEvent =
  | {
      type: 'state:sync';
      payload: {
        self: ChatUser;
        users: ChatUser[];
        publicRooms: ChatRoom[];
        privateRooms: ChatRoom[];
        messagesByTarget: Record<string, ChatMessage[]>;
      };
    }
  | {
      type: 'users:updated';
      payload: {
        users: ChatUser[];
      };
    }
  | {
      type: 'room:created';
      payload: {
        room: ChatRoom;
      };
    }
  | {
      type: 'room:joined';
      payload: {
        room: ChatRoom;
        messages: ChatMessage[];
      };
    }
  | {
      type: 'room:left';
      payload: {
        roomId: string;
      };
    }
  | {
      type: 'room:error';
      payload: {
        message: string;
      };
    }
  | {
      type: 'dm:history';
      payload: {
        targetKey: string;
        peer: ChatUser | null;
        messages: ChatMessage[];
      };
    }
  | {
      type: 'message:created';
      payload: {
        targetKey: string;
        message: ChatMessage;
      };
    }
  | {
      type: 'typing:changed';
      payload: {
        targetKey: string;
        userId: string;
        userName: string;
        isTyping: boolean;
      };
    };
