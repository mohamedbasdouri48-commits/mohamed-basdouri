import { motion } from 'framer-motion';
import { Bot, Sparkles, BookOpen, Lightbulb, Code2, RotateCcw } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import ChatMessage from '../components/ai/ChatMessage';
import ChatComposer from '../components/ai/ChatComposer';
import TypingIndicator from '../components/ai/TypingIndicator';
import { useAIChat } from '../hooks/useAIChat';
import { useAuth } from '../context/AuthContext';
import { getHomeForRole } from '../lib/navigation';
import { staggerContainer } from '../lib/motion';
import { cn } from '../lib/cn';

const PROMPTS = [
  { icon: BookOpen, text: 'Summarize what I should focus on this week' },
  { icon: Lightbulb, text: 'Explain recursion with a simple example' },
  { icon: Code2, text: 'Help me debug a JavaScript async function' },
  { icon: Sparkles, text: 'Create a 5-question quiz on React hooks' },
];

export default function AIAssistant() {
  const { user } = useAuth();
  const home = getHomeForRole(user?.role);
  const homeLabel = user?.role === 'admin' ? 'Admin' : user?.role === 'teacher' ? 'Teaching' : 'Dashboard';
  const { messages, input, setInput, loading, error, send, clear, bottomRef } = useAIChat();
  const hasConversation = messages.length > 1;

  return (
    <AppShell fullWidth hideMobileNav>
      <div className="flex flex-col h-[calc(100vh-var(--header-h))] max-h-[calc(100dvh-var(--header-h))]">
        <div className="shrink-0 border-b border-[var(--border)] glass-strong px-4 lg:px-6 py-5 relative overflow-hidden">
          <div className="absolute inset-0 gradient-bg opacity-[0.06]" />
          <PageHeader
            className="!mb-0 relative"
            title="NexusAI Assistant"
            description="Instant help with lessons, concepts, quizzes, and study plans."
            breadcrumbs={[{ label: homeLabel, to: home }, { label: 'AI Assistant' }]}
            actions={
              hasConversation && (
                <Button variant="ghost" size="sm" onClick={clear}>
                  <RotateCcw className="w-4 h-4" /> New chat
                </Button>
              )
            }
          />
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="max-w-3xl mx-auto px-4 py-6 lg:py-8 w-full min-h-full">
            {!hasConversation ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center text-center py-8 lg:py-16"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.05 }}
                  className="w-16 h-16 rounded-[var(--radius-xl)] bg-[var(--primary-muted)] border border-blue-200 dark:border-blue-900 flex items-center justify-center mb-6"
                >
                  <Bot className="w-8 h-8 text-[var(--primary)]" strokeWidth={1.5} />
                </motion.div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  How can I <span className="gradient-text">help you learn?</span>
                </h2>
                <p className="text-body mt-3 max-w-md text-base">
                  Ask questions about your courses, get explanations, or generate practice quizzes.
                </p>
                <motion.div
                  variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                  className="grid sm:grid-cols-2 gap-3 mt-10 w-full max-w-xl text-left"
                >
                  {PROMPTS.map(({ icon: Icon, text }, i) => (
                    <motion.button
                      key={text}
                      type="button"
                      variants={{ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0, transition: { delay: i * 0.06 } } }}
                      onClick={() => send(text)}
                      disabled={loading}
                      className={cn(
                        'flex items-start gap-3 p-4 rounded-[var(--radius-lg)] text-left',
                        'border border-[var(--border)] bg-[var(--surface)]',
                        'hover:border-[var(--primary)] hover:bg-[var(--primary-muted)] hover:shadow-sm',
                        'transition-all duration-[var(--transition)] cursor-pointer disabled:opacity-50'
                      )}
                    >
                      <Icon className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-sm text-[var(--text-secondary)] leading-snug">{text}</span>
                    </motion.button>
                  ))}
                </motion.div>
              </motion.div>
            ) : (
              <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
                {messages.map((msg, i) => (
                  <ChatMessage
                    key={`${msg.createdAt}-${i}`}
                    role={msg.role}
                    content={msg.content}
                    createdAt={msg.createdAt}
                    isError={msg.isError}
                  />
                ))}
                {loading && <TypingIndicator />}
                <div ref={bottomRef} className="h-1" />
              </motion.div>
            )}
          </div>
        </div>

        <ChatComposer
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onSend={() => send()}
          loading={loading}
          error={error}
        />
      </div>
    </AppShell>
  );
}
