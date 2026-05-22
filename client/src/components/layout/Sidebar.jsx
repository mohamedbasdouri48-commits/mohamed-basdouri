import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Trophy, Flame } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getNavForRole } from '../../lib/navigation';
import Avatar from '../ui/Avatar';
import { cn } from '../../lib/cn';

export default function Sidebar() {
  const { user } = useAuth();
  const groups = getNavForRole(user?.role);

  return (
    <aside className="shell-sidebar hidden lg:flex flex-col border-r border-[var(--border)] bg-opacity-70 backdrop-blur-xl">
      <div className="h-[var(--header-h)] px-6 flex items-center border-b border-[var(--border)] shrink-0">
        <Link to="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: 8, scale: 1.05 }}
            className="w-9 h-9 rounded-[var(--radius-lg)] gradient-bg flex items-center justify-center shadow-md shadow-[var(--glow)]"
          >
            <Zap className="w-4.5 h-4.5 text-white fill-white/10" strokeWidth={2.25} />
          </motion.div>
          <span className="font-display font-extrabold text-lg text-[var(--text)] tracking-tight">
            Nexus<span className="gradient-text">Learn</span>
          </span>
        </Link>
      </div>

      <div className="p-4 border-b border-[var(--border)] bg-[var(--surface)] bg-opacity-40">
        <div className="flex items-center gap-3 p-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-solid)] shadow-sm">
          <Avatar src={user?.avatar_url} name={user?.full_name} size="md" className="ring-2 ring-[var(--primary)]/20" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold truncate text-[var(--text)]">{user?.full_name}</p>
            <p className="text-[10px] text-[var(--primary)] font-bold uppercase tracking-wider capitalize mt-0.5">{user?.role}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <div className="rounded-[var(--radius-lg)] glass p-3 text-center border border-[var(--border)] hover:border-[var(--primary)]/30 transition-colors shadow-sm group">
            <p className="font-display font-extrabold text-base text-[var(--text)] flex items-center justify-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              {user?.xp?.toLocaleString() ?? 0}
            </p>
            <p className="text-overline !text-[9px] mt-1 text-[var(--text-subtle)] font-bold group-hover:text-[var(--primary)] transition-colors">XP</p>
          </div>
          <div className="rounded-[var(--radius-lg)] glass p-3 text-center border border-[var(--border)] hover:border-orange-500/30 transition-colors shadow-sm group">
            <p className="font-display font-extrabold text-base text-[var(--text)] flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500/10 animate-pulse-soft" />
              {user?.streak ?? 0}
            </p>
            <p className="text-overline !text-[9px] mt-1 text-[var(--text-subtle)] font-bold group-hover:text-orange-500 transition-colors">Streak</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3.5 space-y-6">
        {groups.map((group) => (
          <div key={group.group}>
            <p className="px-3 mb-2.5 text-[10px] font-bold text-[var(--text-subtle)] uppercase tracking-widest">{group.group}</p>
            <ul className="space-y-1">
              {group.items.map(({ to, icon: Icon, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) => cn(
                      'flex items-center gap-3 px-3.5 py-3 rounded-[var(--radius-lg)] text-sm transition-all duration-[var(--transition)] cursor-pointer border border-transparent font-medium',
                      isActive
                        ? 'nav-item-active'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--primary-muted)] hover:border-[var(--border)]'
                    )}
                  >
                    {({ isActive }) => (
                      <>
                        <Icon className={cn('w-4.5 h-4.5 shrink-0', isActive ? 'text-[var(--primary)]' : 'text-[var(--text-subtle)]')} strokeWidth={isActive ? 2.25 : 1.75} />
                        <span className="truncate font-semibold">{label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
