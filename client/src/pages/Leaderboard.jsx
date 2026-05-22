import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Medal, Crown, Flame } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PublicLayout from '../components/layout/PublicLayout';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Avatar from '../components/ui/Avatar';
import { leaderboardAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/cn';

const podiumOrder = [1, 0, 2];

const rankStyles = {
  1: { // Gold (1st place, idx === 0)
    height: 'h-36 sm:h-40',
    color: 'text-amber-500 font-extrabold',
    bg: 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 shadow-md shadow-amber-500/25 border border-amber-300/30 text-amber-950',
    label: 'Gold'
  },
  2: { // Silver (2nd place, idx === 1)
    height: 'h-24 sm:h-28',
    color: 'text-slate-400 font-bold',
    bg: 'bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 border border-slate-200/20 text-slate-900',
    label: 'Silver'
  },
  3: { // Bronze (3rd place, idx === 2)
    height: 'h-16 sm:h-20',
    color: 'text-amber-700 font-semibold',
    bg: 'bg-gradient-to-b from-amber-600 via-amber-700 to-amber-800 border border-amber-600/20 text-amber-50',
    label: 'Bronze'
  }
};

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    leaderboardAPI.list().then((r) => setLeaders(r.data)).catch(() => {});
  }, []);

  const Layout = isAuthenticated ? AppShell : PublicLayout;
  const top3 = leaders.slice(0, 3);
  const rest = leaders.slice(3);

  return (
    <Layout>
      <PageContainer>
        <PageHeader
          title="Leaderboard"
          description="Top learners ranked by XP. Keep your streak to climb higher."
          breadcrumbs={
            isAuthenticated
              ? [{ label: 'Community', to: '/leaderboard' }, { label: 'Rankings' }]
              : [{ label: 'Home', to: '/' }, { label: 'Leaderboard' }]
          }
        />

        {top3.length >= 3 && (
          <div className="ui-card ui-card-padded">
            <div className="flex justify-center items-end gap-4 sm:gap-10 pt-4">
              {podiumOrder.map((idx) => {
                const l = top3[idx];
                const rank = idx + 1;
                const style = rankStyles[rank];
                return (
                  <motion.div
                    key={l.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className={cn(
                      'flex flex-col items-center',
                      idx === 0 && 'order-2',
                      idx === 1 && 'order-1',
                      idx === 2 && 'order-3'
                    )}
                  >
                    {idx === 0 && <Crown className="w-6 h-6 text-amber-500 mb-2 animate-bounce-soft" />}
                    <Avatar src={l.avatar_url} name={l.full_name} size="lg" className="ring-4 ring-offset-2 ring-transparent group-hover:ring-[var(--primary)] transition-all" />
                    <p className="text-sm font-semibold mt-3 text-center max-w-[100px] truncate text-[var(--text)]">{l.full_name}</p>
                    <p className={cn('text-sm font-bold mt-0.5', style.color)}>{l.xp} XP</p>
                    <div
                      className={cn(
                        style.height,
                        style.bg,
                        'w-16 sm:w-20 rounded-t-[var(--radius-lg)] mt-3 flex items-center justify-center font-extrabold text-base select-none transition-all duration-300'
                      )}
                    >
                      #{l.rank}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        <Section title="All rankings" description={`${leaders.length} learners`}>
          <div className="divide-y divide-[var(--border)]">
            {rest.map((l) => (
              <div
                key={l.id}
                className={cn(
                  'flex items-center gap-4 py-4 first:pt-0 last:pb-0',
                  l.id === user?.id && 'bg-[var(--primary-muted)] -mx-6 px-6 rounded-[var(--radius-lg)]'
                )}
              >
                <span className="w-8 text-center font-semibold text-caption">#{l.rank}</span>
                <Avatar src={l.avatar_url} name={l.full_name} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{l.full_name}</p>
                  <p className="text-caption flex items-center gap-1 mt-0.5">
                    <Flame className="w-3 h-3 text-orange-500" /> {l.streak} day streak
                  </p>
                </div>
                <span className="font-semibold text-[var(--primary)] shrink-0">{l.xp} XP</span>
                {Number(l.rank) <= 10 && <Medal className="w-4 h-4 text-[var(--primary)] shrink-0" />}
              </div>
            ))}
            {rest.length === 0 && leaders.length <= 3 && (
              <p className="text-body py-8 text-center">More rankings will appear as learners earn XP.</p>
            )}
          </div>
        </Section>
      </PageContainer>
    </Layout>
  );
}
