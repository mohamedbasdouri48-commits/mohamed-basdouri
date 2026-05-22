import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Sun, Moon, Bell, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { searchAPI, notificationsAPI } from '../../services/api';
import { getHomeForRole } from '../../lib/navigation';
import Avatar from '../ui/Avatar';
import { cn } from '../../lib/cn';

export default function AppHeader() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [results, setResults] = useState(null);
  const [notifs, setNotifs] = useState([]);
  const [showNotifs, setShowNotifs] = useState(false);

  const home = getHomeForRole(user?.role);

  const handleSearch = async (q) => {
    setSearch(q);
    if (q.length < 2) { setResults(null); return; }
    try {
      const { data } = await searchAPI.query(q);
      setResults(data);
    } catch { setResults(null); }
  };

  const loadNotifs = async () => {
    try {
      const { data } = await notificationsAPI.list();
      setNotifs(data);
      setShowNotifs((v) => !v);
    } catch { /* ignore */ }
  };

  useEffect(() => {
    const close = () => setShowNotifs(false);
    if (showNotifs) document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [showNotifs]);

  return (
    <header className="shell-header">
      <div className="h-full max-w-[1400px] mx-auto px-4 lg:px-6 flex items-center gap-4">
        <Link to={home} className="flex items-center gap-2 shrink-0 lg:hidden">
          <div className="w-8 h-8 rounded-[var(--radius)] bg-[var(--primary)] flex items-center justify-center">
            <span className="text-white text-xs font-bold">N</span>
          </div>
        </Link>

        <div className="flex-1 max-w-md relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-subtle)] pointer-events-none" />
          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            onBlur={() => setTimeout(() => setResults(null), 200)}
            placeholder="Search courses..."
            className="w-full h-9 pl-9 pr-3 text-sm rounded-[var(--radius)] bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-muted)]"
          />
          {results && (
            <div className="absolute top-full mt-1 w-full ui-card overflow-hidden shadow-md z-50 !p-0">
              {results.courses?.length > 0 ? results.courses.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onMouseDown={() => { navigate(`/courses/${c.slug}`); setResults(null); setSearch(''); }}
                  className="w-full px-4 py-2.5 text-left text-sm hover:bg-[var(--surface-hover)] border-b border-[var(--border)] last:border-0 cursor-pointer"
                >
                  <span className="font-medium block text-[var(--text)]">{c.title}</span>
                  <span className="text-caption">{c.instructor_name}</span>
                </button>
              )) : (
                <p className="px-4 py-3 text-caption">No results</p>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <button type="button" onClick={toggleTheme} aria-label="Toggle theme"
            className="p-2 rounded-[var(--radius)] text-[var(--text-muted)] hover:bg-[var(--surface-hover)] cursor-pointer">
            {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); loadNotifs(); }}
            className="p-2 rounded-[var(--radius)] hover:bg-[var(--surface-hover)] relative cursor-pointer">
            <Bell className="w-[18px] h-[18px] text-[var(--text-muted)]" />
            {notifs.filter((n) => !n.is_read).length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[var(--primary)] rounded-full" />
            )}
          </button>
          {showNotifs && (
            <div className="absolute right-4 top-[calc(var(--header-h)+4px)] w-80 ui-card shadow-md z-50 !p-0" onClick={(e) => e.stopPropagation()}>
              <div className="px-4 py-3 border-b border-[var(--border)] text-h3">Notifications</div>
              <div className="max-h-72 overflow-y-auto">
                {notifs.slice(0, 6).map((n) => (
                  <div key={n.id} className={cn('px-4 py-3 border-b border-[var(--border)] text-sm', !n.is_read && 'bg-[var(--primary-muted)]')}>
                    <p className="font-medium text-[var(--text)]">{n.title}</p>
                    <p className="text-caption mt-0.5">{n.message}</p>
                  </div>
                ))}
                {notifs.length === 0 && <p className="px-4 py-6 text-caption text-center">No notifications</p>}
              </div>
            </div>
          )}
          <Link to="/profile" className="hidden sm:block p-1 rounded-[var(--radius)] hover:bg-[var(--surface-hover)]">
            <Avatar src={user?.avatar_url} name={user?.full_name} size="sm" />
          </Link>
          <button type="button" onClick={logout} title="Sign out"
            className="hidden sm:flex p-2 rounded-[var(--radius)] text-[var(--text-muted)] hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 cursor-pointer">
            <LogOut className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
