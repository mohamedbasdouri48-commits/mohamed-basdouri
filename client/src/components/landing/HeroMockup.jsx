import { motion } from 'framer-motion';
import { Play, Brain, Trophy, Flame, CheckCircle } from 'lucide-react';

export default function HeroMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative perspective-[1200px]"
    >
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-violet-500/10 to-amber-500/10 blur-2xl" />
      <div className="relative card !p-0 overflow-hidden border-[var(--border-strong)] glow">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-[10px] font-mono text-[var(--text-subtle)] ml-2">nexuslearn.app/learn</span>
        </div>

        <div className="grid md:grid-cols-5 min-h-[280px]">
          <div className="md:col-span-3 bg-black relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/40 to-violet-900/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center cursor-pointer"
              >
                <Play className="w-7 h-7 text-white ml-1" fill="white" />
              </motion.div>
            </div>
            <div className="absolute bottom-3 left-3 right-3 h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full gradient-bg-cyan rounded-full"
                initial={{ width: '35%' }}
                animate={{ width: ['35%', '68%', '35%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>

          <div className="md:col-span-2 p-4 space-y-3 bg-[var(--bg-elevated)] border-l border-[var(--border)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Progress</span>
              <span className="text-xs font-mono text-cyan-400">68%</span>
            </div>
            <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
              <div className="h-full w-[68%] gradient-bg-cyan rounded-full" />
            </div>
            {['React Hooks', 'TypeScript', 'State Mgmt'].map((l, i) => (
              <div key={l} className="flex items-center gap-2 text-xs">
                {i < 2 ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <span className="w-3.5 h-3.5 rounded-full border border-[var(--border)]" />}
                <span className={i < 2 ? 'text-[var(--text-muted)] line-through' : ''}>{l}</span>
              </div>
            ))}
            <div className="pt-2 flex gap-2">
              <div className="flex-1 rounded-xl bg-cyan-500/10 border border-cyan-500/20 p-2 text-center">
                <Flame className="w-4 h-4 text-amber-400 mx-auto" />
                <p className="text-[10px] font-bold mt-1">7 day</p>
              </div>
              <div className="flex-1 rounded-xl bg-violet-500/10 border border-violet-500/20 p-2 text-center">
                <Trophy className="w-4 h-4 text-cyan-400 mx-auto" />
                <p className="text-[10px] font-bold mt-1">1,250 XP</p>
              </div>
            </div>
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2.5 flex gap-2">
              <Brain className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-[var(--text-muted)] leading-relaxed">NexusAI: Great question! useState returns a pair...</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
