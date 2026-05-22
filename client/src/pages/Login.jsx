import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, ArrowLeft, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getHomeForRole } from '../lib/navigation';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import MeshBackground from '../components/effects/MeshBackground';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(email, password);
      navigate(getHomeForRole(user.role));
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen app-bg flex relative overflow-hidden">
      <MeshBackground />
      <Link to="/" className="absolute top-6 left-6 z-10 flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>

      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden lg:flex lg:w-[48%] items-center justify-center p-16 relative z-[1] border-r border-[var(--border)]"
      >
        <div className="max-w-md">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 rounded-[var(--radius-xl)] gradient-bg flex items-center justify-center mb-10 shadow-lg"
          >
            <Zap className="w-7 h-7 text-white" />
          </motion.div>
          <h1 className="font-display text-4xl font-bold leading-tight">
            Welcome<br /><span className="gradient-text">back</span>
          </h1>
          <p className="text-body mt-6 text-base leading-relaxed">
            Your courses, progress, and AI tutor — all in one beautiful workspace.
          </p>
          <div className="mt-10 p-5 rounded-[var(--radius-xl)] glass border border-[var(--border)]">
            <p className="text-overline mb-3 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Demo</p>
            <p className="font-mono text-sm text-[var(--text)]">emma@student.com</p>
            <p className="font-mono text-sm text-[var(--text-muted)]">Password123!</p>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 flex items-center justify-center p-6 relative z-[1]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="w-full max-w-md ui-card-glass shadow-lg">
            <h2 className="font-display text-2xl font-bold">Sign in</h2>
            <p className="text-body mt-1 mb-6">Continue to NexusLearn</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <PasswordInput label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              {error && (
                <div className="px-3 py-2.5 rounded-[var(--radius-lg)] bg-red-500/10 border border-red-200 text-sm text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}
              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>
            <p className="text-center text-caption mt-6">
              New here? <Link to="/register" className="text-[var(--primary)] font-semibold hover:underline">Create account</Link>
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
