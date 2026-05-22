import {
  LayoutDashboard, BookOpen, Bot, Trophy, MessageCircle, StickyNote,
  Award, User, Settings, Users, BarChart3, Shield, GraduationCap,
} from 'lucide-react';

export const NAV = {
  student: [
    { group: 'Overview', items: [
      { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/ai', icon: Bot, label: 'AI Assistant' },
    ]},
    { group: 'Learn', items: [
      { to: '/courses', icon: BookOpen, label: 'Courses' },
      { to: '/notes', icon: StickyNote, label: 'Notes' },
      { to: '/certificates', icon: Award, label: 'Certificates' },
    ]},
    { group: 'Community', items: [
      { to: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
      { to: '/chat', icon: MessageCircle, label: 'Messages' },
    ]},
    { group: 'Account', items: [
      { to: '/profile', icon: User, label: 'Profile' },
    ]},
  ],
  teacher: [
    { group: 'Teaching', items: [
      { to: '/teacher', icon: LayoutDashboard, label: 'Overview' },
      { to: '/teacher/courses', icon: GraduationCap, label: 'My courses' },
      { to: '/courses', icon: BookOpen, label: 'Catalog' },
    ]},
    { group: 'Tools', items: [
      { to: '/ai', icon: Bot, label: 'AI Assistant' },
      { to: '/chat', icon: MessageCircle, label: 'Messages' },
    ]},
    { group: 'Account', items: [
      { to: '/profile', icon: Settings, label: 'Settings' },
    ]},
  ],
  admin: [
    { group: 'Admin', items: [
      { to: '/admin', icon: Shield, label: 'Dashboard' },
      { to: '/admin/users', icon: Users, label: 'Users' },
    ]},
    { group: 'Platform', items: [
      { to: '/courses', icon: BookOpen, label: 'Courses' },
      { to: '/leaderboard', icon: BarChart3, label: 'Analytics' },
      { to: '/ai', icon: Bot, label: 'AI Assistant' },
    ]},
  ],
};

export function getNavForRole(role) {
  return NAV[role] || NAV.student;
}

export function getHomeForRole(role) {
  if (role === 'admin') return '/admin';
  if (role === 'teacher') return '/teacher';
  return '/dashboard';
}
