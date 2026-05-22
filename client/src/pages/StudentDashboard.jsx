import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Trophy, Flame, TrendingUp, Play, ArrowRight, Bot, Sparkles } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import StatCard from '../components/ui/StatCard';
import Section from '../components/ui/Section';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { SkeletonRow } from '../components/ui/Skeleton';
import { coursesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const chartData = [
  { day: 'Mon', xp: 20 }, { day: 'Tue', xp: 45 }, { day: 'Wed', xp: 30 },
  { day: 'Thu', xp: 60 }, { day: 'Fri', xp: 40 }, { day: 'Sat', xp: 80 }, { day: 'Sun', xp: 55 },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [enrolled, setEnrolled] = useState([]);
  const [loading, setLoading] = useState(true);
  const firstName = user?.full_name?.split(' ')[0] || 'Learner';
  const level = Math.floor((user?.xp || 0) / 500) + 1;

  useEffect(() => {
    coursesAPI.enrolled()
      .then((r) => setEnrolled(r.data))
      .catch(() => setEnrolled([]))
      .finally(() => setLoading(false));
  }, []);

  const avgProgress = enrolled.length
    ? Math.round(enrolled.reduce((a, c) => a + Number(c.progress_percent), 0) / enrolled.length)
    : 0;

  return (
    <AppShell>
      <PageContainer>
        {/* Welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[var(--radius-2xl)] gradient-bg p-[1px] mb-8"
        >
          <div className="relative rounded-[calc(var(--radius-2xl)-1px)] bg-[var(--surface-solid)] px-6 py-8 sm:px-8 sm:py-10 overflow-hidden">
            <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full gradient-bg opacity-20 blur-3xl" />
            <div className="absolute -left-4 bottom-0 w-32 h-32 rounded-full bg-[var(--accent)] opacity-10 blur-2xl" />
            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <p className="text-overline mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Good to see you
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">
                  Welcome back, {firstName}
                </h1>
                <p className="text-body mt-2 max-w-md">Continue your learning journey — you are on level {level}.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Badge variant="primary" className="!text-sm !px-3 !py-1">Level {level}</Badge>
                <Link to="/courses"><Button variant="secondary"><BookOpen className="w-4 h-4" /> Browse</Button></Link>
                <Link to="/ai"><Button><Bot className="w-4 h-4" /> Ask AI</Button></Link>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="stats-grid">
          <StatCard index={0} icon={BookOpen} label="Enrolled" value={enrolled.length} />
          <StatCard index={1} icon={Trophy} label="Total XP" value={user?.xp?.toLocaleString() ?? '0'} change="+50 this week" />
          <StatCard index={2} icon={Flame} label="Streak" value={`${user?.streak ?? 0}d`} />
          <StatCard index={3} icon={TrendingUp} label="Progress" value={`${avgProgress}%`} />
        </div>

        <div className="content-grid">
          <Section
            title="Continue learning"
            description="Pick up where you left off"
            action={enrolled.length > 0 && (
              <Link to="/courses" className="text-caption font-semibold text-[var(--primary)] hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          >
            {loading ? (
              <div className="space-y-3">{[1, 2, 3].map((i) => <SkeletonRow key={i} />)}</div>
            ) : enrolled.length === 0 ? (
              <EmptyState icon={BookOpen} title="No courses yet" description="Explore the catalog and start learning today." actionLabel="Browse courses" actionTo="/courses" />
            ) : (
              <div className="space-y-3">
                {enrolled.slice(0, 5).map((course, i) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ x: 4 }}
                    className="flex gap-4 items-center p-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface-solid)] hover:border-[var(--border-strong)] hover:shadow-md transition-all group"
                  >
                    <img src={course.thumbnail_url} alt="" className="w-28 h-16 rounded-[var(--radius-lg)] object-cover shrink-0 ring-2 ring-[var(--border)] group-hover:ring-[var(--primary)]/30 transition-all" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate group-hover:text-[var(--primary)] transition-colors">{course.title}</p>
                      <ProgressBar value={course.progress_percent} className="mt-2" showLabel />
                      <p className="text-caption mt-1">{course.instructor_name}</p>
                    </div>
                    <Link to={`/learn/${course.slug}`} className="shrink-0">
                      <Button size="sm"><Play className="w-4 h-4" /> Resume</Button>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </Section>

          <div className="space-y-6">
            <Section title="Weekly XP" className="ui-card-glass">
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="xpGradDash" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--gradient-start)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--gradient-end)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fill: 'var(--text-subtle)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-subtle)', fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip contentStyle={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12, boxShadow: 'var(--shadow)' }} />
                  <Area type="monotone" dataKey="xp" stroke="var(--primary)" fill="url(#xpGradDash)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </Section>

            <motion.div
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-[var(--radius-xl)] gradient-bg p-[1px]"
            >
              <div className="rounded-[calc(var(--radius-xl)-1px)] bg-[var(--surface-solid)] p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] gradient-bg flex items-center justify-center shrink-0 shadow-md animate-float">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-display font-bold text-[var(--text)]">NexusAI Assistant</p>
                  <p className="text-body mt-1">Get instant help with lessons, quizzes, and study plans.</p>
                  <Link to="/ai" className="inline-block mt-4">
                    <Button size="sm">Open assistant <ArrowRight className="w-4 h-4" /></Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
