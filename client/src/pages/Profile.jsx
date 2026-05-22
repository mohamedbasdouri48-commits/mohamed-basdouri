import { useState } from 'react';
import { Save, Trophy, Flame, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { usersAPI } from '../services/api';
import { cn } from '../lib/cn';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    bio: user?.bio || '',
    avatar_url: user?.avatar_url || '',
  });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await usersAPI.updateProfile({ ...form, theme });
      updateUser(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch { /* ignore */ } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell>
      <PageContainer className="max-w-2xl">
        <PageHeader
          title="Profile settings"
          description="Manage your account and preferences."
          breadcrumbs={[{ label: 'Account', to: '/profile' }, { label: 'Settings' }]}
        />

        <div className="ui-card ui-card-padded flex items-center gap-5">
          <Avatar src={form.avatar_url || user?.avatar_url} name={form.full_name} size="xl" />
          <div className="min-w-0">
            <p className="text-h2 truncate">{user?.full_name}</p>
            <p className="text-body">{user?.email}</p>
            <p className="text-caption capitalize mt-1">{user?.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="ui-card ui-card-padded flex items-center gap-3">
            <Trophy className="w-8 h-8 text-amber-500 shrink-0" />
            <div>
              <p className="text-xl font-semibold text-[var(--text)]">{user?.xp?.toLocaleString()}</p>
              <p className="text-caption">Total XP</p>
            </div>
          </div>
          <div className="ui-card ui-card-padded flex items-center gap-3">
            <Flame className="w-8 h-8 text-orange-500 shrink-0" />
            <div>
              <p className="text-xl font-semibold text-[var(--text)]">{user?.streak} days</p>
              <p className="text-caption">Streak</p>
            </div>
          </div>
        </div>

        <Section title="Personal information">
          <div className="space-y-4">
            <Input label="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            <Input label="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            <Input label="Avatar URL" value={form.avatar_url} onChange={(e) => setForm({ ...form, avatar_url: e.target.value })} hint="Image URL for your profile photo" />
          </div>
        </Section>

        <Section title="Appearance">
          <div
            onClick={toggleTheme}
            className="w-full flex items-center justify-between p-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-solid)] hover:border-[var(--primary)] transition-all duration-[var(--transition)] cursor-pointer group select-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[var(--radius)] bg-[var(--primary-muted)] flex items-center justify-center text-[var(--primary)] transition-colors">
                {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text)]">Dark Theme</p>
                <p className="text-caption">Adjust the visual mode of your workspace</p>
              </div>
            </div>
            {/* Styled Toggle Switch */}
            <div className={cn(
              'w-11 h-6 rounded-full p-0.5 transition-colors duration-300 relative',
              theme === 'dark' ? 'bg-[var(--primary)]' : 'bg-slate-300'
            )}>
              <motion.div 
                layout 
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5" 
                style={{ left: theme === 'dark' ? '22px' : '2px' }}
              />
            </div>
          </div>
        </Section>

        <Button onClick={handleSave} className="w-full" disabled={saving} type="button">
          <Save className="w-4 h-4" /> {saved ? 'Saved!' : saving ? 'Saving...' : 'Save changes'}
        </Button>
      </PageContainer>
    </AppShell>
  );
}
