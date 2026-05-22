import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon, Menu, X, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { searchAPI } from '../../services/api';
import { getHomeForRole } from '../../lib/navigation';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import { cn } from '../../lib/cn';

export default function Navbar() {
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState('');
  const [results, setResults] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = location.pathname === '/';
  const home = isAuthenticated ? getHomeForRole(user?.role) : '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = async (q) => {
    setSearch(q);
    if (q.length < 2) { setResults(null); return; }
    try {
      const { data } = await searchAPI.query(q);
      setResults(data);
    } catch { setResults(null); }
  };

  const publicLinks = [
    { to: '/courses', label: 'Courses' },
    { to: '/leaderboard', label: 'Leaderboard' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isHome
          ? 'glass-strong border-b border-[var(--border)] shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="page-container !py-0 flex items-center gap-4" style={{ height: 'var(--navbar-height)' }}>
        <Link to={home} className="flex items-center gap-2.5 shrink-0 group">
          <motion.div 
            whileHover={{ rotate: 8, scale: 1.05 }} 
            className="w-10 h-10 rounded-[var(--radius-lg)] gradient-bg flex items-center justify-center shadow-md shadow-[var(--glow)]"
          >
            <Zap className="w-5 h-5 text-white fill-white/10" strokeWidth={2.25} />
          </motion.div>
          <span className="font-display font-bold text-xl text-[var(--text)] tracking-tight hidden sm:block">
            Nexus<span className="gradient-text">Learn</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1.5 ml-4">
          {publicLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                'px-4 py-2 rounded-[var(--radius-lg)] text-sm font-medium transition-all relative',
                location.pathname.startsWith(l.to)
                  ? 'text-[var(--primary)] font-semibold bg-[var(--primary-muted)] shadow-sm border border-[var(--border)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--primary-muted)]'
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1 max-w-sm mx-auto relative hidden sm:block">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-subtle)] pointer-events-none" />
            <input
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              onBlur={() => setTimeout(() => setResults(null), 200)}
              placeholder="Search courses..."
              className="w-full h-10 pl-10 pr-4 text-sm rounded-[var(--radius-lg)] glass border border-[var(--border)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-muted)] transition-all placeholder:text-[var(--text-subtle)] text-[var(--text)]"
            />
          </div>
          <AnimatePresence>
            {results && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full mt-2 w-full ui-card-glass overflow-hidden shadow-lg z-50 !p-0 border border-[var(--border-strong)]"
              >
                {results.courses?.length > 0 ? results.courses.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onMouseDown={() => { navigate(`/courses/${c.slug}`); setResults(null); setSearch(''); }}
                    className="w-full px-4 py-3 text-left text-sm hover:bg-[var(--primary-muted)] border-b border-[var(--border)] last:border-0 cursor-pointer transition-colors"
                  >
                    <span className="font-semibold block text-[var(--text)]">{c.title}</span>
                    <span className="text-caption mt-0.5">{c.instructor_name}</span>
                  </button>
                )) : (
                  <p className="px-4 py-3 text-caption text-center">No results found</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          <motion.button 
            type="button" 
            whileTap={{ scale: 0.9 }} 
            onClick={toggleTheme} 
            aria-label="Toggle theme"
            className="p-2.5 rounded-[var(--radius-lg)] text-[var(--text-secondary)] hover:bg-[var(--primary-muted)] hover:text-[var(--primary)] border border-transparent transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-[18px] h-[18px] text-[var(--primary)]" /> : <Moon className="w-[18px] h-[18px] text-[var(--text-secondary)]" />}
          </motion.button>

          {isAuthenticated ? (
            <>
              <Link to="/profile" className="hidden sm:block p-1 rounded-full border border-transparent hover:border-[var(--primary)] transition-all">
                <Avatar src={user?.avatar_url} name={user?.full_name} size="sm" />
              </Link>
              <Link to={home} className="hidden md:block">
                <Button size="sm" variant="secondary" className="font-semibold">Dashboard</Button>
              </Link>
            </>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link to="/register"><Button size="sm">Get started</Button></Link>
            </div>
          )}

          <button 
            type="button" 
            className="md:hidden p-2.5 rounded-[var(--radius-lg)] text-[var(--text-secondary)] hover:bg-[var(--primary-muted)] transition-colors cursor-pointer" 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="md:hidden border-t border-[var(--border)] glass-strong overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {publicLinks.map((l) => (
                <Link 
                  key={l.to} 
                  to={l.to} 
                  onClick={() => setMenuOpen(false)} 
                  className={cn(
                    'block px-4 py-3 rounded-[var(--radius-lg)] text-sm font-medium transition-colors',
                    location.pathname.startsWith(l.to)
                      ? 'bg-[var(--primary-muted)] text-[var(--primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--primary-muted)]'
                  )}
                >
                  {l.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <Link 
                  to={home} 
                  onClick={() => setMenuOpen(false)} 
                  className="block px-4 py-3 rounded-[var(--radius-lg)] text-sm font-semibold text-[var(--primary)] hover:bg-[var(--primary-muted)] transition-colors"
                >
                  Dashboard
                </Link>
              ) : (
                <div className="pt-2 border-t border-[var(--border)] space-y-2">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-4 py-3 text-sm text-[var(--text-secondary)] hover:bg-[var(--primary-muted)] rounded-[var(--radius-lg)] font-medium text-center transition-colors">Sign in</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="block">
                    <Button className="w-full">Get started</Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
