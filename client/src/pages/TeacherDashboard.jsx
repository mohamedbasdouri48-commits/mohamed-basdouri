import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, DollarSign, Star, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { coursesAPI } from '../services/api';

export default function TeacherDashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    coursesAPI.teacherCourses().then((r) => setCourses(r.data)).catch(() => {});
  }, []);

  const totalStudents = courses.reduce((a, c) => a + (c.enrollment_count || 0), 0);
  const avgRating = courses.length ? (courses.reduce((a, c) => a + Number(c.rating), 0) / courses.length).toFixed(1) : '—';
  const revenue = courses.reduce((a, c) => a + Number(c.price) * (c.enrollment_count || 0), 0);
  const chartData = courses.map((c) => ({
    name: c.title.length > 16 ? `${c.title.slice(0, 16)}…` : c.title,
    students: c.enrollment_count,
  }));

  return (
    <AppShell>
      <PageContainer>
        <PageHeader
          title="Teaching overview"
          description="Manage your courses, track enrollments, and grow your audience."
          breadcrumbs={[{ label: 'Teaching', to: '/teacher' }, { label: 'Overview' }]}
          actions={
            <Link to="/courses">
              <Button type="button"><Plus className="w-4 h-4" /> Browse catalog</Button>
            </Link>
          }
        />

        <div className="stats-grid">
          <StatCard icon={BookOpen} label="My courses" value={courses.length} />
          <StatCard icon={Users} label="Total students" value={totalStudents.toLocaleString()} />
          <StatCard icon={Star} label="Avg. rating" value={avgRating} />
          <StatCard icon={DollarSign} label="Est. revenue" value={`$${revenue.toLocaleString()}`} />
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <Section title="Enrollment by course" className="lg:col-span-3">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData} barSize={28}>
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-subtle)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-subtle)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="students" fill="var(--primary)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-body text-center py-12">Create your first course to see analytics.</p>
            )}
          </Section>

          <Section title="Your courses" description={`${courses.length} total`} className="lg:col-span-2">
            <div className="space-y-2 max-h-[280px] overflow-y-auto">
              {courses.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-3 rounded-[var(--radius-lg)] border border-[var(--border)] hover:bg-[var(--surface-hover)] transition-colors">
                  <div className="min-w-0 flex-1 pr-3">
                    <p className="text-sm font-medium truncate">{c.title}</p>
                    <p className="text-caption mt-0.5">{c.enrollment_count} students</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <Badge variant={c.is_published ? 'success' : 'warning'}>{c.is_published ? 'Live' : 'Draft'}</Badge>
                    <span className="text-caption">★ {c.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </PageContainer>
    </AppShell>
  );
}
