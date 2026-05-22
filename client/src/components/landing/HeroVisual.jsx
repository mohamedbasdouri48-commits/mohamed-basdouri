import { motion } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';

export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto aspect-square max-h-[480px]">
      <motion.div
        className="absolute inset-4 rounded-[var(--radius-2xl)] gradient-bg opacity-20 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      {/* Dynamic 3D Hero Image Frame */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative w-full h-full rounded-[var(--radius-2xl)] overflow-hidden border border-[var(--border-strong)] glass-strong shadow-2xl p-2 group"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary-muted)] to-transparent opacity-30 pointer-events-none" />
        
        {/* Core Video with premium interactive hover zoom & tilt */}
        <div className="relative w-full h-full rounded-[calc(var(--radius-2xl)-8px)] overflow-hidden bg-[#06080F]">
          <motion.video
            src="/nexus_learn_hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-90 select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06080f]/80 via-transparent to-transparent" />
          
          {/* Mock UI Overlays */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-3 rounded-xl glass-strong border border-[var(--border)] max-w-[240px]"
            >
              <p className="text-xs font-semibold flex items-center gap-1 text-[var(--text)]">
                NexusAI Tutor <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
              </p>
              <p className="text-[10px] text-[var(--text-secondary)] mt-0.5 leading-normal">
                "Hi Emma! Ready to boost your streak? Let's dive into React Hooks!"
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-orange-500/30 glass flex items-center gap-2"
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <div className="text-left">
                <p className="text-[9px] text-amber-200/80 font-bold uppercase tracking-wider">Active Streak</p>
                <p className="text-xs font-black text-amber-400">7 Days 🔥</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      
      {/* Decorative Interactive Floating Badge */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 -right-2 px-3 py-1.5 rounded-full glass-strong text-xs font-bold shadow-lg border border-[var(--border-strong)] text-[var(--primary)] flex items-center gap-1.5 cursor-default select-none"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary)]" />
        </span>
        ✨ AI-Powered Nexus
      </motion.div>
    </div>
  );
}

