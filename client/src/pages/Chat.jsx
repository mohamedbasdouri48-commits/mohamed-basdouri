import { useEffect, useState, useRef } from 'react';
import { Send, Hash, Users } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { chatAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { cn } from '../lib/cn';

function formatTime(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Chat() {
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const { user } = useAuth();
  const { socket, onlineCount } = useSocket();
  const bottomRef = useRef(null);

  useEffect(() => {
    chatAPI.rooms().then((r) => {
      setRooms(r.data);
      if (r.data.length) setActiveRoom(r.data[0]);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!activeRoom) return;
    chatAPI.messages(activeRoom.id).then((r) => setMessages(r.data)).catch(() => setMessages([]));
    socket?.emit('join_room', activeRoom.id);
  }, [activeRoom, socket]);

  useEffect(() => {
    if (!socket || !activeRoom) return;
    const handler = (msg) => {
      if (msg.room_id === activeRoom.id) setMessages((m) => [...m, msg]);
    };
    socket.on('new_message', handler);
    return () => socket.off('new_message', handler);
  }, [socket, activeRoom]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || !activeRoom) return;
    const content = input.trim();
    setInput('');
    try {
      await chatAPI.send(activeRoom.id, content);
    } catch { /* optimistic UI still shows message */ }
    socket?.emit('send_message', {
      roomId: activeRoom.id,
      userId: user.id,
      content,
      full_name: user.full_name,
      avatar_url: user.avatar_url,
    });
    setMessages((m) => [...m, {
      content,
      user_id: user.id,
      full_name: user.full_name,
      avatar_url: user.avatar_url,
      created_at: new Date().toISOString(),
    }]);
  };

  return (
    <AppShell>
      <PageContainer className="flex flex-col gap-6">
        <PageHeader
          title="Community chat"
          description="Connect with learners and instructors in real time."
          badge={
            <Badge variant="success">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block mr-1.5 animate-pulse" />
              {onlineCount || 0} online
            </Badge>
          }
        />

        <div className="ui-card !p-0 flex flex-col lg:flex-row overflow-hidden flex-1 min-h-[480px] max-h-[calc(100vh-220px)]">
          <aside className="lg:w-56 border-b lg:border-b-0 lg:border-r border-[var(--border)] shrink-0">
            <div className="p-4 border-b border-[var(--border)]">
              <p className="text-overline">Channels</p>
            </div>
            <div className="p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto lg:max-h-none">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveRoom(room)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-[var(--radius)] text-sm font-medium whitespace-nowrap lg:w-full transition-colors cursor-pointer',
                    activeRoom?.id === room.id
                      ? 'nav-item-active'
                      : 'text-[var(--text-muted)] hover:bg-[var(--surface-hover)]'
                  )}
                >
                  <Hash className="w-4 h-4 shrink-0" />
                  {room.name}
                </button>
              ))}
            </div>
          </aside>

          <div className="flex-1 flex flex-col min-w-0 min-h-0">
            <div className="px-4 py-3 border-b border-[var(--border)] flex items-center gap-2 shrink-0">
              <Users className="w-4 h-4 text-[var(--text-muted)]" />
              <span className="text-h3">{activeRoom?.name || 'Select a channel'}</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
              {messages.length === 0 ? (
                <EmptyState
                  title="No messages yet"
                  description="Be the first to say hello in this channel."
                />
              ) : (
                messages.map((msg, i) => {
                  const isMine = msg.user_id === user?.id;
                  return (
                    <div key={i} className={cn('flex gap-3', isMine && 'flex-row-reverse')}>
                      <Avatar src={msg.avatar_url} name={msg.full_name} size="sm" />
                      <div className={cn('flex flex-col gap-0.5 min-w-0 max-w-[75%]', isMine && 'items-end')}>
                        <span className="text-caption">{msg.full_name} · {formatTime(msg.created_at)}</span>
                        <div
                          className={cn(
                            'px-4 py-2.5 rounded-[var(--radius-lg)] text-sm leading-relaxed',
                            isMine
                              ? 'bg-[var(--primary)] text-white rounded-br-sm'
                              : 'bg-[var(--surface)] border border-[var(--border)] rounded-bl-sm'
                          )}
                        >
                          {msg.content}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            <div className="p-4 border-t border-[var(--border)] flex gap-2 shrink-0">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
                placeholder={activeRoom ? `Message #${activeRoom.name}...` : 'Select a channel'}
                disabled={!activeRoom}
                className="flex-1 h-9 px-3 text-sm rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-muted)] disabled:opacity-50"
              />
              <Button onClick={send} disabled={!input.trim() || !activeRoom} type="button">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
