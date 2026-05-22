import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, Bot, MessageCircle, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getHomeForRole } from '../../lib/navigation';
import { cn } from '../../lib/cn';

function getTabs(role) {
  const home = getHomeForRole(role);
  const map = {
    student: [
      { to: home, icon: LayoutDashboard, label: 'Home', end: true },
      { to: '/courses', icon: BookOpen, label: 'Courses' },
      { to: '/ai', icon: Bot, label: 'AI' },
      { to: '/chat', icon: MessageCircle, label: 'Chat' },
      { to: '/profile', icon: User, label: 'You' },
    ],
    teacher: [
      { to: home, icon: LayoutDashboard, label: 'Home', end: true },
      { to: '/courses', icon: BookOpen, label: 'Courses' },
      { to: '/ai', icon: Bot, label: 'AI' },
      { to: '/profile', icon: User, label: 'You' },
    ],
    admin: [
      { to: home, icon: LayoutDashboard, label: 'Admin', end: true },
      { to: '/courses', icon: BookOpen, label: 'Courses' },
      { to: '/ai', icon: Bot, label: 'AI' },
      { to: '/profile', icon: User, label: 'You' },
    ],
  };
  return map[role] || map.student;
}

export default function MobileNav() {
  const { user } = useAuth();
  const items = getTabs(user?.role || 'student');

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 safe-area-pb">
      <div className="glass-strong rounded-[var(--radius-2xl)] border border-[var(--border)] shadow-lg px-2 py-2">
        <div className="flex justify-around items-center">
          {items.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="flex flex-col items-center min-w-[52px] py-1"
            >
              {({ isActive }) => (
                <motion.div
                  className={cn(
                    'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-[var(--radius-xl)] transition-colors',
                    isActive && 'gradient-bg shadow-md'
                  )}
                  whileTap={{ scale: 0.92 }}
                >
                  <Icon className={cn('w-5 h-5', isActive ? 'text-white' : 'text-[var(--text-muted)]')} strokeWidth={isActive ? 2.25 : 1.75} />
                  <span className={cn('text-[10px] font-semibold', isActive ? 'text-white' : 'text-[var(--text-subtle)]')}>{label}</span>
                </motion.div>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
