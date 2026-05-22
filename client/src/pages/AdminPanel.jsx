import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Users, BookOpen, GraduationCap, DollarSign } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Section from '../components/ui/Section';
import { adminAPI } from '../services/api';

export default function AdminPanel() {
  const location = useLocation();
  const isUsersPage = location.pathname.includes('/users');
  const [data, setData] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    adminAPI.dashboard().then((r) => setData(r.data)).catch(() => {});
    adminAPI.users().then((r) => setUsers(r.data)).catch(() => {});
  }, []);

  const handleRoleChange = async (userId, role) => {
    await adminAPI.updateRole(userId, role);
    setUsers((u) => u.map((user) => (user.id === userId ? { ...user, role } : user)));
  };

  const totalUsers = data?.users_by_role?.reduce((a, r) => a + parseInt(r.count, 10), 0) || 0;

  return (
    <AppShell>
      <PageContainer>
        <PageHeader
          title={isUsersPage ? 'User management' : 'Admin dashboard'}
          description="Platform overview, user management, and course analytics."
          breadcrumbs={[
            { label: 'Admin', to: '/admin' },
            { label: isUsersPage ? 'Users' : 'Dashboard' },
          ]}
        />

        <div className="stats-grid">
          <StatCard icon={Users} label="Total users" value={totalUsers} />
          <StatCard icon={BookOpen} label="Courses" value={data?.courses?.total || 0} />
          <StatCard icon={GraduationCap} label="Enrollments" value={data?.total_enrollments || 0} />
          <StatCard icon={DollarSign} label="Est. revenue" value={`$${Number(data?.estimated_revenue || 0).toLocaleString()}`} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {!isUsersPage && (
            <Section title="Top courses" description="By enrollment">
              <div className="divide-y divide-[var(--border)]">
                {data?.top_courses?.length ? data.top_courses.map((c, i) => (
                  <div key={c.title} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                    <span className="w-7 h-7 rounded-[var(--radius)] bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center text-xs font-semibold text-[var(--text-muted)]">
                      {i + 1}
                    </span>
                    <span className="flex-1 text-sm font-medium truncate">{c.title}</span>
                    <span className="text-caption shrink-0">{c.enrollment_count} enrolled</span>
                  </div>
                )) : (
                  <p className="text-body py-4">No course data yet.</p>
                )}
              </div>
            </Section>
          )}

          <Section
            title="User management"
            description="Change roles"
            className={isUsersPage ? 'lg:col-span-2' : ''}
          >
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {users.map((u) => (
                <div key={u.id} className="flex items-center gap-3 p-3 rounded-[var(--radius-lg)] border border-[var(--border)]">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{u.full_name}</p>
                    <p className="text-caption truncate">{u.email}</p>
                  </div>
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    className="text-xs h-8 px-2 rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] capitalize focus:outline-none focus:border-[var(--primary)] cursor-pointer"
                    aria-label={`Role for ${u.full_name}`}
                  >
                    <option value="student">student</option>
                    <option value="teacher">teacher</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </PageContainer>
    </AppShell>
  );
}
