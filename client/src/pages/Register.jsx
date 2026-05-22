import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getHomeForRole } from '../lib/navigation';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import MeshBackground from '../components/effects/MeshBackground';
import { cn } from '../lib/cn';

const perks = ['Free to start', 'AI tutor included', 'XP & certificates'];

export default function Register() {
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await register(form);
      navigate(getHomeForRole(user.role));
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen app-bg flex relative overflow-hidden">
      <MeshBackground />
      <Link to="/" className="absolute top-6 left-6 z-10 flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--primary)]">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>

      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden lg:flex lg:w-[48%] items-center justify-center p-16 relative z-[1] border-r border-[var(--border)]"
      >
        <div className="max-w-md">
          <div className="w-14 h-14 rounded-[var(--radius-xl)] gradient-bg flex items-center justify-center mb-8 shadow-lg">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-display text-4xl font-bold">Start learning<br /><span className="gradient-text">today</span></h1>
          <ul className="mt-10 space-y-4">
            {perks.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3 text-body text-base"
              >
                <CheckCircle2 className="w-5 h-5 text-[var(--primary)] shrink-0" />
                {p}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="flex-1 flex items-center justify-center p-6 relative z-[1]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="w-full max-w-md ui-card-glass shadow-lg">
            <h2 className="font-display text-2xl font-bold">Create account</h2>
            <p className="text-body mt-1 mb-6">Join NexusLearn in under a minute</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <PasswordInput label="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required hint="At least 8 characters" />
              <div>
                <p className="text-sm font-medium text-[var(--text-secondary)] mb-2">I am a</p>
                <div className="grid grid-cols-2 gap-2">
                  {['student', 'teacher'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setForm({ ...form, role: r })}
                      className={cn(
                        'py-2.5 rounded-[var(--radius-lg)] text-sm font-semibold capitalize transition-all cursor-pointer',
                        form.role === r ? 'gradient-bg text-white shadow-md' : 'glass border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--primary)]'
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              {error && <div className="px-3 py-2.5 rounded-[var(--radius-lg)] bg-red-500/10 border border-red-200 text-sm text-red-600">{error}</div>}
              <Button type="submit" className="w-full" size="lg" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</Button>
            </form>
            <p className="text-center text-caption mt-6">
              Have an account? <Link to="/login" className="text-[var(--primary)] font-semibold hover:underline">Sign in</Link>
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
