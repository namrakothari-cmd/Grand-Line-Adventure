import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Globe,
  Hash,
  KeyRound,
  Lock,
  LogOut,
  Maximize2,
  MessageSquare,
  Minimize2,
  Plus,
  Send,
  Settings,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { useWorldChat } from '../../context/WorldChatContext';
import { ChatFaction, getDmTargetKey, getRoomTargetKey } from '../../types/chat';

interface WorldChatboxProps {
  mode: 'full' | 'drawer';
  onExpandToFull?: () => void;
}

const FACTIONS: ChatFaction[] = [
  'Pirates',
  'Marines',
  'Revolutionaries',
  'Bounty Hunters',
  'Explorer',
];

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const WorldChatbox: React.FC<WorldChatboxProps> = ({ mode, onExpandToFull }) => {
  const {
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
    typingUsersForActive,
    errorNotice,
    clearError,
    setDrawerOpen,
    selectTarget,
    sendMessage,
    updateProfile,
    createRoom,
    joinPrivateRoom,
    leavePrivateRoom,
    setTyping,
    avatarOptions,
    colorOptions,
  } = useWorldChat();

  const [messageInput, setMessageInput] = useState('');
  const [sidebarTab, setSidebarTab] = useState<'all' | 'people'>('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createIsPrivate, setCreateIsPrivate] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomDesc, setNewRoomDesc] = useState('');
  const [newRoomPasscode, setNewRoomPasscode] = useState('');

  const [showJoinForm, setShowJoinForm] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState('');

  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [draftName, setDraftName] = useState(selfUser?.name || '');
  const [draftAvatar, setDraftAvatar] = useState(selfUser?.avatar || '🏴‍☠️');
  const [draftFaction, setDraftFaction] = useState<ChatFaction>(selfUser?.faction || 'Pirates');
  const [draftColor, setDraftColor] = useState(selfUser?.color || '#f59e0b');

  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [mobileShowSidebar, setMobileShowSidebar] = useState(false);

  const feedEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (selfUser && !showProfileEditor) {
      setDraftName(selfUser.name);
      setDraftAvatar(selfUser.avatar);
      setDraftFaction(selfUser.faction);
      setDraftColor(selfUser.color);
    }
  }, [selfUser, showProfileEditor]);

  const activeMessages = messagesByTarget[activeTargetKey] || [];

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages.length, activeTargetKey]);

  const otherUsers = useMemo(
    () => users.filter((u) => u.id !== selfId),
    [users, selfId]
  );

  const onlineCount = useMemo(
    () => users.filter((u) => u.online).length,
    [users]
  );

  const activeRoom = useMemo(() => {
    if (activeTarget.type !== 'room') return null;
    return (
      publicRooms.find((r) => r.id === activeTarget.roomId) ||
      privateRooms.find((r) => r.id === activeTarget.roomId) ||
      null
    );
  }, [activeTarget, publicRooms, privateRooms]);

  const activePeer = useMemo(() => {
    if (activeTarget.type !== 'dm') return null;
    return users.find((u) => u.id === activeTarget.peerId) || null;
  }, [activeTarget, users]);

  const handleInputChange = (val: string) => {
    setMessageInput(val);
    setTyping(val.trim().length > 0);
    if (typingTimeoutRef.current) window.clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = window.setTimeout(() => {
      setTyping(false);
    }, 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    sendMessage(messageInput);
    setMessageInput('');
    setTyping(false);
    if (typingTimeoutRef.current) window.clearTimeout(typingTimeoutRef.current);
  };

  const handleCreateRoomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    createRoom({
      name: newRoomName.trim(),
      description: newRoomDesc.trim(),
      isPrivate: createIsPrivate,
      passcode: createIsPrivate ? newRoomPasscode.trim() : undefined,
    });
    setNewRoomName('');
    setNewRoomDesc('');
    setNewRoomPasscode('');
    setShowCreateForm(false);
    setMobileShowSidebar(false);
  };

  const handleJoinCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCodeInput.trim()) return;
    joinPrivateRoom(joinCodeInput);
    setJoinCodeInput('');
    setShowJoinForm(false);
    setMobileShowSidebar(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: draftName || 'Sailor',
      avatar: draftAvatar,
      faction: draftFaction,
      color: draftColor,
    });
    setShowProfileEditor(false);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 1800);
  };

  const containerHeight = mode === 'full' ? 'h-[680px]' : 'h-[540px]';

  const sidebarContent = (
    <div className="flex flex-col h-full bg-stone-950/90 border-r border-stone-800">
      {/* User Identity Header */}
      <div className="p-3.5 border-b border-stone-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-base border border-stone-700 shrink-0"
            style={{ backgroundColor: `${selfUser?.color || '#f59e0b'}22` }}
          >
            {selfUser?.avatar || '🏴‍☠️'}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-stone-100 truncate">
              {selfUser?.name || 'Connecting...'}
            </div>
            <div className="text-[11px] text-stone-400 flex items-center gap-1.5">
              <span>{selfUser?.faction || 'Pirates'}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  connectionStatus === 'connected' ? 'text-emerald-400' : 'text-amber-400'
                }
              >
                {connectionStatus === 'connected' ? 'Online' : 'Syncing'}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowProfileEditor((v) => !v)}
          className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition shrink-0"
          title="Edit Profile"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Inline Profile Editor */}
      {showProfileEditor && (
        <form
          onSubmit={handleSaveProfile}
          className="p-3.5 border-b border-stone-800 bg-stone-900/70 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-200">Your Profile</span>
            <button
              type="button"
              onClick={() => setShowProfileEditor(false)}
              className="text-stone-400 hover:text-stone-200 text-xs"
            >
              Cancel
            </button>
          </div>
          <input
            type="text"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            maxLength={28}
            placeholder="Display name"
            className="w-full px-3 py-1.5 rounded-lg bg-stone-950 border border-stone-700 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
          />
          <select
            value={draftFaction}
            onChange={(e) => setDraftFaction(e.target.value as ChatFaction)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-700 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
          >
            {FACTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
          <div className="flex flex-wrap gap-1">
            {avatarOptions.map((av) => (
              <button
                key={av}
                type="button"
                onClick={() => setDraftAvatar(av)}
                className={`w-7 h-7 rounded-md text-sm flex items-center justify-center transition ${
                  draftAvatar === av
                    ? 'bg-amber-500/25 border border-amber-500'
                    : 'bg-stone-950 border border-stone-800 hover:border-stone-700'
                }`}
              >
                {av}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex gap-1.5">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setDraftColor(c)}
                  className={`w-5 h-5 rounded-full border transition ${
                    draftColor === c ? 'border-white scale-110' : 'border-stone-700'
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
            <button
              type="submit"
              className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-semibold transition whitespace-nowrap shrink-0"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Drawer Tab Toggle on Compact Mode */}
      {mode === 'drawer' && (
        <div className="p-2 border-b border-stone-800 flex gap-1">
          <button
            type="button"
            onClick={() => setSidebarTab('all')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition whitespace-nowrap ${
              sidebarTab === 'all'
                ? 'bg-stone-800 text-amber-300'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Channels
          </button>
          <button
            type="button"
            onClick={() => setSidebarTab('people')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition whitespace-nowrap ${
              sidebarTab === 'people'
                ? 'bg-stone-800 text-amber-300'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            People ({onlineCount})
          </button>
        </div>
      )}

      {/* Scrollable Channels & People */}
      <div className="flex-1 overflow-y-auto p-3 space-y-5">
        {(mode === 'full' || sidebarTab === 'all') && (
          <>
            {/* Public Channels */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold text-stone-400 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-sky-400" />
                  <span>Public Channels</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCreateIsPrivate(false);
                    setShowCreateForm(true);
                    setShowJoinForm(false);
                  }}
                  className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-0.5 whitespace-nowrap shrink-0"
                  title="Create Public Room"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New</span>
                </button>
              </div>

              <div className="space-y-1">
                {publicRooms.map((room) => {
                  const key = getRoomTargetKey(room.id);
                  const unread = unreadByTarget[key] || 0;
                  const isActive = activeTarget.type === 'room' && activeTarget.roomId === room.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => {
                        selectTarget({ type: 'room', roomId: room.id });
                        setMobileShowSidebar(false);
                      }}
                      className={`w-full px-2.5 py-2 rounded-lg text-left flex items-center justify-between gap-2 transition ${
                        isActive
                          ? 'bg-amber-500/15 text-amber-200 border border-amber-500/35'
                          : 'text-stone-300 hover:bg-stone-900 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Hash className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                        <span className="text-xs font-medium truncate">{room.name}</span>
                      </div>
                      {unread > 0 && (
                        <span className="text-[11px] font-mono tabular-nums font-bold text-amber-400 shrink-0">
                          {unread}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Private Rooms (Invite Code) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold text-stone-400 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Private Rooms</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowJoinForm((v) => !v);
                      setShowCreateForm(false);
                    }}
                    className="text-[11px] text-stone-300 hover:text-amber-300 whitespace-nowrap shrink-0"
                    title="Join Private Room with Code"
                  >
                    Join
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCreateIsPrivate(true);
                      setShowCreateForm(true);
                      setShowJoinForm(false);
                    }}
                    className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-0.5 whitespace-nowrap shrink-0"
                    title="Create Private Room"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Private</span>
                  </button>
                </div>
              </div>

              {privateRooms.length === 0 ? (
                <p className="px-2 py-2 text-[11px] text-stone-500 leading-relaxed">
                  No private rooms joined. Create one or enter an invite code.
                </p>
              ) : (
                <div className="space-y-1">
                  {privateRooms.map((room) => {
                    const key = getRoomTargetKey(room.id);
                    const unread = unreadByTarget[key] || 0;
                    const isActive = activeTarget.type === 'room' && activeTarget.roomId === room.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => {
                          selectTarget({ type: 'room', roomId: room.id });
                          setMobileShowSidebar(false);
                        }}
                        className={`w-full px-2.5 py-2 rounded-lg text-left flex items-center justify-between gap-2 transition ${
                          isActive
                            ? 'bg-amber-500/15 text-amber-200 border border-amber-500/35'
                            : 'text-stone-300 hover:bg-stone-900 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span className="text-xs font-medium truncate">{room.name}</span>
                        </div>
                        {unread > 0 && (
                          <span className="text-[11px] font-mono tabular-nums font-bold text-amber-400 shrink-0">
                            {unread}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* Create Room Form */}
        {showCreateForm && (
          <form
            onSubmit={handleCreateRoomSubmit}
            className="p-3 rounded-xl bg-stone-900 border border-stone-800 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-100">
                {createIsPrivate ? 'New Private Room' : 'New Public Channel'}
              </span>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="text-stone-400 hover:text-stone-200 text-xs"
              >
                Cancel
              </button>
            </div>
            <div className="flex gap-1 p-1 rounded-lg bg-stone-950">
              <button
                type="button"
                onClick={() => setCreateIsPrivate(false)}
                className={`flex-1 py-1 text-[11px] font-medium rounded-md transition ${
                  !createIsPrivate ? 'bg-stone-800 text-stone-100' : 'text-stone-400'
                }`}
              >
                Public
              </button>
              <button
                type="button"
                onClick={() => setCreateIsPrivate(true)}
                className={`flex-1 py-1 text-[11px] font-medium rounded-md transition ${
                  createIsPrivate ? 'bg-stone-800 text-amber-300' : 'text-stone-400'
                }`}
              >
                Private
              </button>
            </div>
            <input
              type="text"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              maxLength={40}
              placeholder="Room name"
              required
              className="w-full px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-700 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
            />
            <input
              type="text"
              value={newRoomDesc}
              onChange={(e) => setNewRoomDesc(e.target.value)}
              maxLength={120}
              placeholder="Short topic (optional)"
              className="w-full px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-700 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
            />
            {createIsPrivate && (
              <input
                type="text"
                value={newRoomPasscode}
                onChange={(e) => setNewRoomPasscode(e.target.value)}
                maxLength={16}
                placeholder="Custom code (or auto-generate)"
                className="w-full px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-700 text-xs font-mono text-amber-300 focus:outline-none focus:border-amber-500 uppercase"
              />
            )}
            <button
              type="submit"
              className="w-full py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-semibold transition"
            >
              Create Room
            </button>
          </form>
        )}

        {/* Join Private Room Form */}
        {showJoinForm && (
          <form
            onSubmit={handleJoinCodeSubmit}
            className="p-3 rounded-xl bg-stone-900 border border-stone-800 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-100">Join Private Room</span>
              <button
                type="button"
                onClick={() => setShowJoinForm(false)}
                className="text-stone-400 hover:text-stone-200 text-xs"
              >
                Cancel
              </button>
            </div>
            <input
              type="text"
              value={joinCodeInput}
              onChange={(e) => setJoinCodeInput(e.target.value)}
              maxLength={16}
              placeholder="Enter invite code"
              required
              className="w-full px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-700 text-xs font-mono text-amber-300 uppercase focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="w-full py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-semibold transition"
            >
              Join Room
            </button>
          </form>
        )}

        {/* Direct Messages / People List */}
        {(mode === 'full' || sidebarTab === 'people') && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-semibold text-stone-400 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                <span>Direct Messages</span>
              </span>
              <span className="text-[11px] font-mono tabular-nums text-stone-500">
                {onlineCount} online
              </span>
            </div>

            {otherUsers.length === 0 ? (
              <p className="px-2 py-2 text-[11px] text-stone-500 leading-relaxed">
                No other users connected yet. Open another tab or invite a friend to chat privately 1-on-1.
              </p>
            ) : (
              <div className="space-y-1">
                {otherUsers.map((u) => {
                  const dmKey = getDmTargetKey(selfId, u.id);
                  const unread = unreadByTarget[dmKey] || 0;
                  const isActive = activeTarget.type === 'dm' && activeTarget.peerId === u.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        selectTarget({ type: 'dm', peerId: u.id });
                        setMobileShowSidebar(false);
                      }}
                      className={`w-full px-2.5 py-2 rounded-lg text-left flex items-center justify-between gap-2 transition ${
                        isActive
                          ? 'bg-amber-500/15 text-amber-200 border border-amber-500/35'
                          : 'text-stone-300 hover:bg-stone-900 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-sm shrink-0">{u.avatar}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-medium truncate">{u.name}</div>
                          <div className="text-[10px] text-stone-500 flex items-center gap-1">
                            <span>{u.faction}</span>
                            <span aria-hidden="true">·</span>
                            <span className={u.online ? 'text-emerald-400' : 'text-stone-500'}>
                              {u.online ? 'Online' : 'Offline'}
                            </span>
                          </div>
                        </div>
                      </div>
                      {unread > 0 && (
                        <span className="text-[11px] font-mono tabular-nums font-bold text-amber-400 shrink-0">
                          {unread}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const isPrivateConversation =
    activeTarget.type === 'dm' || Boolean(activeRoom?.isPrivate);

  return (
    <div
      className={`bg-stone-900/95 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col ${containerHeight}`}
    >
      {/* Top Bar */}
      <div className="px-4 py-3 border-b border-stone-800 bg-stone-950/90 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileShowSidebar((v) => !v)}
            className="md:hidden p-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-300 hover:text-stone-100"
            title="Toggle Channels & People"
          >
            <Users className="w-4 h-4" />
          </button>

          {activeTarget.type === 'dm' ? (
            <>
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-sm shrink-0">
                {activePeer?.avatar || '🔒'}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-stone-100 truncate">
                    {activePeer?.name || 'Private Conversation'}
                  </span>
                  <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </div>
                <div className="text-[11px] text-stone-400 flex items-center gap-1.5">
                  <span className="text-amber-300">Private 1-on-1</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePeer?.online ? 'Online now' : 'Offline'}</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0">
                {activeRoom?.isPrivate ? (
                  <Lock className="w-4 h-4 text-amber-400" />
                ) : (
                  <Globe className="w-4 h-4 text-sky-400" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-stone-100 truncate">
                    {activeRoom?.name || 'Grand Line Tavern'}
                  </span>
                </div>
                <div className="text-[11px] text-stone-400 flex items-center gap-1.5 truncate">
                  <span className={activeRoom?.isPrivate ? 'text-amber-300' : 'text-sky-300'}>
                    {activeRoom?.isPrivate ? 'Private Room' : 'Public Channel'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">
                    {activeRoom?.description || 'Open chat across the seas'}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Actions: Private Room Invite Code, Reconnect Status, Expand/Close */}
        <div className="flex items-center gap-2 shrink-0">
          {activeRoom?.isPrivate && activeRoom.inviteCode && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCopyCode(activeRoom.inviteCode!)}
                className="px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-700 hover:border-amber-500/50 text-xs font-mono text-amber-300 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition"
                title="Copy Private Invite Code"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>{activeRoom.inviteCode}</span>
                {copiedCode === activeRoom.inviteCode ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-stone-400" />
                )}
              </button>
              <button
                type="button"
                onClick={() => leavePrivateRoom(activeRoom.id)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-red-400 hover:bg-stone-900 transition"
                title="Leave Private Room"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-stone-400 px-2">
            <span
              className={`w-2 h-2 rounded-full ${
                connectionStatus === 'connected'
                  ? 'bg-emerald-500'
                  : 'bg-amber-500 animate-pulse'
              }`}
            />
            <span className="whitespace-nowrap">
              {connectionStatus === 'connected' ? 'Live' : 'Reconnecting...'}
            </span>
          </div>

          {mode === 'drawer' && onExpandToFull && (
            <button
              type="button"
              onClick={onExpandToFull}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition"
              title="Open Full Chat View"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          {mode === 'drawer' && (
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition"
              title="Minimize Chatbox"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Error Alert Banner */}
      {errorNotice && (
        <div className="px-4 py-2 bg-red-950/60 border-b border-red-800/60 flex items-center justify-between text-xs text-red-200">
          <span>{errorNotice}</span>
          <button
            type="button"
            onClick={clearError}
            className="text-red-300 hover:text-white font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Privacy / Public Scope Strip */}
      <div className="px-4 py-1.5 bg-stone-950/50 border-b border-stone-800/80 flex items-center justify-between text-[11px] text-stone-400">
        <div className="flex items-center gap-1.5">
          {isPrivateConversation ? (
            <>
              <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>
                {activeTarget.type === 'dm'
                  ? 'Private chat — only you and this user can see these messages.'
                  : 'Private room — only members with the invite code can read or send messages.'}
              </span>
            </>
          ) : (
            <>
              <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Public channel — visible to everyone connected across the Grand Line.</span>
            </>
          )}
        </div>
      </div>

      {/* Main Split Body */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Desktop Sidebar */}
        <div
          className={`${
            mode === 'full' ? 'w-72' : 'w-56'
          } hidden md:block shrink-0 min-h-0`}
        >
          {sidebarContent}
        </div>

        {/* Mobile Drawer Sidebar Overlay */}
        {mobileShowSidebar && (
          <div className="md:hidden absolute inset-y-0 left-0 w-72 z-20 shadow-2xl">
            {sidebarContent}
          </div>
        )}

        {/* Active Message Feed + Composer */}
        <div className="flex-1 flex flex-col min-w-0 bg-stone-900/40">
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {activeMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto space-y-2 py-8">
                <div className="w-11 h-11 rounded-2xl bg-stone-800/80 border border-stone-700 flex items-center justify-center text-amber-400">
                  {isPrivateConversation ? (
                    <Lock className="w-5 h-5" />
                  ) : (
                    <MessageSquare className="w-5 h-5" />
                  )}
                </div>
                <p className="text-sm font-semibold text-stone-200">
                  {activeTarget.type === 'dm'
                    ? `Start a private chat with ${activePeer?.name || 'this user'}`
                    : activeRoom?.isPrivate
                    ? `Private Room: ${activeRoom.name}`
                    : `Welcome to ${activeRoom?.name || 'Grand Line Tavern'}`}
                </p>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {activeRoom?.isPrivate && activeRoom.inviteCode
                    ? `Share invite code ${activeRoom.inviteCode} so friends can join this private room.`
                    : activeTarget.type === 'dm'
                    ? 'Messages sent here are delivered privately between the two of you.'
                    : 'No messages yet. Say hello to everyone online, or select a user on the left for a private 1-on-1 chat.'}
                </p>
              </div>
            ) : (
              activeMessages.map((msg) => {
                const isSelf = msg.senderId === selfId;
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      isSelf ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {!isSelf && (
                      <div
                        className="w-8 h-8 rounded-xl border border-stone-700 flex items-center justify-center text-sm shrink-0 mt-0.5"
                        style={{ backgroundColor: `${msg.senderColor}22` }}
                      >
                        {msg.senderAvatar}
                      </div>
                    )}

                    <div
                      className={`max-w-[78%] space-y-1 ${
                        isSelf ? 'items-end text-right' : 'items-start text-left'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-1.5 text-[11px] text-stone-400 ${
                          isSelf ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <span
                          className="font-semibold"
                          style={{ color: isSelf ? '#fcd34d' : msg.senderColor }}
                        >
                          {isSelf ? 'You' : msg.senderName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{msg.senderFaction}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{formatTime(msg.timestamp)}</span>
                      </div>

                      <div
                        className={`inline-block rounded-2xl px-3.5 py-2 text-xs leading-relaxed text-left break-words ${
                          isSelf
                            ? 'bg-amber-500 text-stone-950 font-medium rounded-tr-sm'
                            : 'bg-stone-950 border border-stone-800 text-stone-100 rounded-tl-sm'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      </div>
                    </div>

                    {isSelf && (
                      <div
                        className="w-8 h-8 rounded-xl border border-stone-700 flex items-center justify-center text-sm shrink-0 mt-0.5"
                        style={{ backgroundColor: `${msg.senderColor}22` }}
                      >
                        {msg.senderAvatar}
                      </div>
                    )}
                  </div>
                );
              })
            )}
            <div ref={feedEndRef} />
          </div>

          {/* Typing Status */}
          {typingUsersForActive.length > 0 && (
            <div className="px-4 py-1 text-[11px] text-amber-300/90 font-medium">
              {typingUsersForActive.join(', ')}{' '}
              {typingUsersForActive.length === 1 ? 'is' : 'are'} typing...
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-stone-800 bg-stone-950/80 flex items-center gap-2"
          >
            <input
              type="text"
              value={messageInput}
              onChange={(e) => handleInputChange(e.target.value)}
              maxLength={2000}
              placeholder={
                activeTarget.type === 'dm'
                  ? `Message ${activePeer?.name || 'user'} privately...`
                  : activeRoom?.isPrivate
                  ? `Message private room ${activeRoom.name}...`
                  : `Message #${activeRoom?.name || 'public'}...`
              }
              className="flex-1 min-w-0 bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={!messageInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-950 text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export const FloatingChatboxWidget: React.FC<{
  activeTab: string;
  onOpenFullTab: () => void;
}> = ({ activeTab, onOpenFullTab }) => {
  const { drawerOpen, setDrawerOpen, totalUnread, connectionStatus } = useWorldChat();

  // Avoid duplicate chat UI when user is already on the full Chatbox tab
  if (activeTab === 'chatbox') return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {drawerOpen ? (
        <div className="w-[calc(100vw-2.5rem)] sm:w-[580px] max-w-[95vw] shadow-2xl">
          <WorldChatbox
            mode="drawer"
            onExpandToFull={() => {
              setDrawerOpen(false);
              onOpenFullTab();
            }}
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="px-4 py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 text-stone-100 border border-amber-500/50 shadow-2xl shadow-black/70 flex items-center gap-2.5 transition"
          aria-label="Open Public and Private Chatbox"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'
            }`}
          />
          <MessageSquare className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold whitespace-nowrap">Chatbox</span>
          {totalUnread > 0 && (
            <span className="px-1.5 py-0.5 rounded-md bg-amber-500 text-stone-950 text-[11px] font-mono tabular-nums font-bold">
              {totalUnread}
            </span>
          )}
        </button>
      )}
    </div>
  );
};
