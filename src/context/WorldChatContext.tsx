import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ChatFaction,
  ChatMessage,
  ChatRoom,
  ChatTarget,
  ChatUser,
  ClientChatEvent,
  ServerChatEvent,
  getDmTargetKey,
  getRoomTargetKey,
  getTargetKey,
} from '../types/chat';

export type ConnectionStatus = 'connecting' | 'connected' | 'reconnecting' | 'disconnected';

interface ProfilePrefs {
  name: string;
  avatar: string;
  faction: ChatFaction;
  color: string;
}

const AVATAR_OPTIONS = ['🏴‍☠️', '⚓', '⚔️', '👒', '🔥', '❄️', '⚡', '🧭', '💀', '🌊'];
const COLOR_OPTIONS = ['#f59e0b', '#ef4444', '#38bdf8', '#10b981', '#a855f7', '#ec4899'];

function getOrCreateTabUserId(): string {
  try {
    const existing = sessionStorage.getItem('grandline_chat_uid');
    if (existing) return existing;
    const generated = `sailor-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    sessionStorage.setItem('grandline_chat_uid', generated);
    return generated;
  } catch {
    return `sailor-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }
}

function getInitialProfile(): ProfilePrefs {
  try {
    const raw = localStorage.getItem('grandline_chat_profile');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.name === 'string') {
        return {
          name: parsed.name.slice(0, 28) || 'Straw Hat Sailor',
          avatar: parsed.avatar || '🏴‍☠️',
          faction: parsed.faction || 'Pirates',
          color: parsed.color || '#f59e0b',
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  const num = Math.floor(100 + Math.random() * 900);
  return {
    name: `Sailor-${num}`,
    avatar: AVATAR_OPTIONS[num % AVATAR_OPTIONS.length],
    faction: 'Pirates',
    color: COLOR_OPTIONS[num % COLOR_OPTIONS.length],
  };
}

interface TypingUserInfo {
  userId: string;
  userName: string;
  expiresAt: number;
}

interface WorldChatContextValue {
  selfId: string;
  selfUser: ChatUser | null;
  connectionStatus: ConnectionStatus;
  users: ChatUser[];
  publicRooms: ChatRoom[];
  privateRooms: ChatRoom[];
  activeTarget: ChatTarget;
  activeTargetKey: string;
  messagesByTarget: Record<string, ChatMessage[]>;
  unreadByTarget: Record<string, number>;
  totalUnread: number;
  typingUsersForActive: string[];
  errorNotice: string | null;
  clearError: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  isFullPageActive: boolean;
  setIsFullPageActive: (active: boolean) => void;
  selectTarget: (target: ChatTarget) => void;
  sendMessage: (text: string) => void;
  updateProfile: (prefs: ProfilePrefs) => void;
  createRoom: (params: { name: string; description: string; isPrivate: boolean; passcode?: string }) => void;
  joinPrivateRoom: (inviteCode: string) => void;
  leavePrivateRoom: (roomId: string) => void;
  setTyping: (isTyping: boolean) => void;
  avatarOptions: string[];
  colorOptions: string[];
}

const WorldChatContext = createContext<WorldChatContextValue | null>(null);

export const WorldChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const selfIdRef = useRef<string>(getOrCreateTabUserId());
  const selfId = selfIdRef.current;

  const [profile, setProfile] = useState<ProfilePrefs>(() => getInitialProfile());
  const profileRef = useRef<ProfilePrefs>(profile);
  profileRef.current = profile;

  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('connecting');
  const [selfUser, setSelfUser] = useState<ChatUser | null>(null);
  const [users, setUsers] = useState<ChatUser[]>([]);
  const [publicRooms, setPublicRooms] = useState<ChatRoom[]>([]);
  const [privateRooms, setPrivateRooms] = useState<ChatRoom[]>([]);
  const [messagesByTarget, setMessagesByTarget] = useState<Record<string, ChatMessage[]>>({});
  const [unreadByTarget, setUnreadByTarget] = useState<Record<string, number>>({});
  const [typingMap, setTypingMap] = useState<Record<string, Record<string, TypingUserInfo>>>({});
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const [activeTarget, setActiveTarget] = useState<ChatTarget>({ type: 'room', roomId: 'general' });
  const activeTargetRef = useRef<ChatTarget>(activeTarget);
  activeTargetRef.current = activeTarget;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerOpenRef = useRef(drawerOpen);
  drawerOpenRef.current = drawerOpen;

  const [isFullPageActive, setIsFullPageActive] = useState(false);
  const isFullPageActiveRef = useRef(isFullPageActive);
  isFullPageActiveRef.current = isFullPageActive;

  const wsRef = useRef<WebSocket | null>(null);
  const pendingQueueRef = useRef<ClientChatEvent[]>([]);
  const reconnectTimerRef = useRef<number | null>(null);
  const reconnectAttemptRef = useRef<number>(0);

  const activeTargetKey = useMemo(
    () => getTargetKey(activeTarget, selfId),
    [activeTarget, selfId]
  );

  const sendEvent = useCallback((event: ClientChatEvent) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(event));
    } else {
      pendingQueueRef.current.push(event);
    }
  }, []);

  const connect = useCallback(() => {
    if (wsRef.current && (wsRef.current.readyState === WebSocket.OPEN || wsRef.current.readyState === WebSocket.CONNECTING)) {
      return;
    }

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/chat`;

    setConnectionStatus(reconnectAttemptRef.current > 0 ? 'reconnecting' : 'connecting');

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      reconnectAttemptRef.current = 0;
      setConnectionStatus('connected');

      const currentProfile = profileRef.current;
      ws.send(
        JSON.stringify({
          type: 'auth:join',
          payload: {
            userId: selfId,
            name: currentProfile.name,
            avatar: currentProfile.avatar,
            faction: currentProfile.faction,
            color: currentProfile.color,
          },
        } satisfies ClientChatEvent)
      );

      // Flush queued events after auth:join
      while (pendingQueueRef.current.length > 0) {
        const queued = pendingQueueRef.current.shift();
        if (queued && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify(queued));
        }
      }
    };

    ws.onmessage = (evt) => {
      let data: ServerChatEvent;
      try {
        data = JSON.parse(evt.data) as ServerChatEvent;
      } catch {
        return;
      }

      if (data.type === 'state:sync') {
        setSelfUser(data.payload.self);
        setUsers(data.payload.users);
        setPublicRooms(data.payload.publicRooms);
        setPrivateRooms(data.payload.privateRooms);
        setMessagesByTarget((prev) => {
          const merged: Record<string, ChatMessage[]> = { ...data.payload.messagesByTarget };
          // Keep any local optimistic messages not yet echoed
          for (const [key, list] of Object.entries(prev)) {
            const serverList = merged[key] || [];
            const serverIds = new Set(serverList.map((m) => m.id));
            const extra = list.filter((m) => !serverIds.has(m.id));
            if (extra.length > 0) {
              merged[key] = [...serverList, ...extra].sort((a, b) => a.timestamp - b.timestamp);
            }
          }
          return merged;
        });
        return;
      }

      if (data.type === 'users:updated') {
        setUsers(data.payload.users);
        const updatedSelf = data.payload.users.find((u) => u.id === selfId);
        if (updatedSelf) setSelfUser(updatedSelf);
        return;
      }

      if (data.type === 'room:created') {
        const room = data.payload.room;
        if (room.isPrivate) {
          setPrivateRooms((prev) => (prev.some((r) => r.id === room.id) ? prev : [...prev, room]));
          setActiveTarget({ type: 'room', roomId: room.id });
        } else {
          setPublicRooms((prev) => (prev.some((r) => r.id === room.id) ? prev : [...prev, room]));
          if (room.createdBy === selfId) {
            setActiveTarget({ type: 'room', roomId: room.id });
          }
        }
        setMessagesByTarget((prev) => ({
          ...prev,
          [getRoomTargetKey(room.id)]: prev[getRoomTargetKey(room.id)] || [],
        }));
        return;
      }

      if (data.type === 'room:joined') {
        const { room, messages } = data.payload;
        if (room.isPrivate) {
          setPrivateRooms((prev) => {
            const exists = prev.some((r) => r.id === room.id);
            return exists ? prev.map((r) => (r.id === room.id ? room : r)) : [...prev, room];
          });
          setActiveTarget({ type: 'room', roomId: room.id });
        } else {
          setPublicRooms((prev) => (prev.some((r) => r.id === room.id) ? prev : [...prev, room]));
        }
        setMessagesByTarget((prev) => ({
          ...prev,
          [getRoomTargetKey(room.id)]: messages,
        }));
        setErrorNotice(null);
        return;
      }

      if (data.type === 'room:left') {
        const { roomId } = data.payload;
        setPrivateRooms((prev) => prev.filter((r) => r.id !== roomId));
        if (activeTargetRef.current.type === 'room' && activeTargetRef.current.roomId === roomId) {
          setActiveTarget({ type: 'room', roomId: 'general' });
        }
        return;
      }

      if (data.type === 'room:error') {
        setErrorNotice(data.payload.message);
        return;
      }

      if (data.type === 'dm:history') {
        const { targetKey, messages } = data.payload;
        setMessagesByTarget((prev) => ({
          ...prev,
          [targetKey]: messages,
        }));
        return;
      }

      if (data.type === 'message:created') {
        const { targetKey, message } = data.payload;
        // Idempotent add/reconcile
        setMessagesByTarget((prev) => {
          const existing = prev[targetKey] || [];
          const idx = existing.findIndex((m) => m.id === message.id);
          if (idx !== -1) {
            const next = [...existing];
            next[idx] = message;
            return { ...prev, [targetKey]: next };
          }
          return { ...prev, [targetKey]: [...existing, message] };
        });

        // Clear sender's typing indicator when message lands
        setTypingMap((prev) => {
          const roomTyping = prev[targetKey];
          if (!roomTyping || !roomTyping[message.senderId]) return prev;
          const copy = { ...roomTyping };
          delete copy[message.senderId];
          return { ...prev, [targetKey]: copy };
        });

        // Increment unread if message is from someone else and chat isn't actively viewing this target
        const currentKey = getTargetKey(activeTargetRef.current, selfId);
        const isViewing = isFullPageActiveRef.current || drawerOpenRef.current;
        if (message.senderId !== selfId && (!isViewing || currentKey !== targetKey)) {
          setUnreadByTarget((prev) => ({
            ...prev,
            [targetKey]: (prev[targetKey] || 0) + 1,
          }));
        }
        return;
      }

      if (data.type === 'typing:changed') {
        const { targetKey, userId, userName, isTyping } = data.payload;
        if (userId === selfId) return;
        setTypingMap((prev) => {
          const roomTyping = { ...(prev[targetKey] || {}) };
          if (isTyping) {
            roomTyping[userId] = {
              userId,
              userName,
              expiresAt: Date.now() + 4000,
            };
          } else {
            delete roomTyping[userId];
          }
          return { ...prev, [targetKey]: roomTyping };
        });
      }
    };

    ws.onclose = () => {
      wsRef.current = null;
      setConnectionStatus('reconnecting');
      const attempt = reconnectAttemptRef.current;
      const delay = Math.min(8000, 1000 * Math.pow(1.5, attempt));
      reconnectAttemptRef.current = attempt + 1;
      if (reconnectTimerRef.current) window.clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = window.setTimeout(() => {
        connect();
      }, delay);
    };

    ws.onerror = () => {
      // handled via onclose reconnect
    };
  }, [selfId]);

  useEffect(() => {
    connect();
    return () => {
      if (reconnectTimerRef.current) window.clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) {
        wsRef.current.onclose = null;
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [connect]);

  // Prune expired typing indicators every second
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      setTypingMap((prev) => {
        let changed = false;
        const next: Record<string, Record<string, TypingUserInfo>> = {};
        for (const [k, map] of Object.entries(prev)) {
          const filtered: Record<string, TypingUserInfo> = {};
          for (const [uid, info] of Object.entries(map)) {
            if (info.expiresAt > now) {
              filtered[uid] = info;
            } else {
              changed = true;
            }
          }
          if (Object.keys(filtered).length > 0) next[k] = filtered;
        }
        return changed ? next : prev;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Clear unread count when viewing active target
  useEffect(() => {
    if (isFullPageActive || drawerOpen) {
      setUnreadByTarget((prev) => {
        if (!prev[activeTargetKey]) return prev;
        const next = { ...prev };
        delete next[activeTargetKey];
        return next;
      });
    }
  }, [activeTargetKey, isFullPageActive, drawerOpen]);

  const selectTarget = useCallback(
    (target: ChatTarget) => {
      setActiveTarget(target);
      const key = getTargetKey(target, selfId);
      setUnreadByTarget((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
      if (target.type === 'dm') {
        sendEvent({ type: 'dm:open', payload: { peerId: target.peerId } });
      }
    },
    [selfId, sendEvent]
  );

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const target = activeTargetRef.current;
      const targetKey = getTargetKey(target, selfId);

      // Optimistic local append
      const optimisticMsg: ChatMessage = {
        id: msgId,
        targetKey,
        targetType: target.type,
        senderId: selfId,
        senderName: profileRef.current.name,
        senderAvatar: profileRef.current.avatar,
        senderFaction: profileRef.current.faction,
        senderColor: profileRef.current.color,
        text: trimmed,
        timestamp: Date.now(),
      };

      setMessagesByTarget((prev) => ({
        ...prev,
        [targetKey]: [...(prev[targetKey] || []), optimisticMsg],
      }));

      sendEvent({
        type: 'message:send',
        payload: {
          id: msgId,
          targetType: target.type,
          roomId: target.type === 'room' ? target.roomId : undefined,
          peerId: target.type === 'dm' ? target.peerId : undefined,
          text: trimmed,
        },
      });
    },
    [selfId, sendEvent]
  );

  const updateProfile = useCallback(
    (prefs: ProfilePrefs) => {
      const clean: ProfilePrefs = {
        name: prefs.name.trim().slice(0, 28) || 'Sailor',
        avatar: prefs.avatar || '🏴‍☠️',
        faction: prefs.faction,
        color: prefs.color,
      };
      setProfile(clean);
      try {
        localStorage.setItem('grandline_chat_profile', JSON.stringify(clean));
      } catch {
        // ignore
      }
      sendEvent({ type: 'user:update', payload: clean });
    },
    [sendEvent]
  );

  const createRoom = useCallback(
    (params: { name: string; description: string; isPrivate: boolean; passcode?: string }) => {
      sendEvent({
        type: 'room:create',
        payload: params,
      });
    },
    [sendEvent]
  );

  const joinPrivateRoom = useCallback(
    (inviteCode: string) => {
      const code = inviteCode.trim().toUpperCase();
      if (!code) return;
      sendEvent({
        type: 'room:join',
        payload: { inviteCode: code },
      });
    },
    [sendEvent]
  );

  const leavePrivateRoom = useCallback(
    (roomId: string) => {
      sendEvent({
        type: 'room:leave',
        payload: { roomId },
      });
    },
    [sendEvent]
  );

  const setTyping = useCallback(
    (isTyping: boolean) => {
      const target = activeTargetRef.current;
      sendEvent({
        type: 'typing:update',
        payload: {
          targetType: target.type,
          roomId: target.type === 'room' ? target.roomId : undefined,
          peerId: target.type === 'dm' ? target.peerId : undefined,
          isTyping,
        },
      });
    },
    [sendEvent]
  );

  const totalUnread = useMemo(
    () => Object.values(unreadByTarget).reduce((sum, count) => sum + count, 0),
    [unreadByTarget]
  );

  const typingUsersForActive = useMemo(() => {
    const activeMap = typingMap[activeTargetKey];
    if (!activeMap) return [];
    return Object.values(activeMap).map((u) => u.userName);
  }, [typingMap, activeTargetKey]);

  const clearError = useCallback(() => setErrorNotice(null), []);

  const value: WorldChatContextValue = {
    selfId,
    selfUser,
    connectionStatus,
    users,
    publicRooms,
    privateRooms,
    activeTarget,
    activeTargetKey,
    messagesByTarget,
    unreadByTarget,
    totalUnread,
    typingUsersForActive,
    errorNotice,
    clearError,
    drawerOpen,
    setDrawerOpen,
    isFullPageActive,
    setIsFullPageActive,
    selectTarget,
    sendMessage,
    updateProfile,
    createRoom,
    joinPrivateRoom,
    leavePrivateRoom,
    setTyping,
    avatarOptions: AVATAR_OPTIONS,
    colorOptions: COLOR_OPTIONS,
  };

  return <WorldChatContext.Provider value={value}>{children}</WorldChatContext.Provider>;
};

export function useWorldChat() {
  const ctx = useContext(WorldChatContext);
  if (!ctx) {
    throw new Error('useWorldChat must be used within a WorldChatProvider');
  }
  return ctx;
}
