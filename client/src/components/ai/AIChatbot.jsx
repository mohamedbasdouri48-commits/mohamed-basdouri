import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAIChat } from '../../hooks/useAIChat';
import ChatMessage from './ChatMessage';
import ChatComposer from './ChatComposer';
/** Compact floating assistant — use on course player; full experience at /ai */
export default function AIChatbot({ courseId, courseTitle }) {
  const [open, setOpen] = useState(false);
  const { messages, input, setInput, loading, send, bottomRef } = useAIChat({
    courseId,
    courseTitle,
    initialMessage: courseTitle
      ? `Ask me anything about **${courseTitle}**.`
      : undefined,
  });

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 w-12 h-12 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-md hover:bg-[var(--primary-hover)] cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI assistant"
      >
        <Bot className="w-5 h-5" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-36 lg:bottom-24 right-4 lg:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[min(520px,70vh)] ui-card !p-0 flex flex-col overflow-hidden shadow-md"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <span className="text-sm font-semibold text-[var(--text)]">NexusAI</span>
              <div className="flex items-center gap-1">
                <Link to="/ai" className="p-2 rounded-[var(--radius)] hover:bg-[var(--surface-hover)] text-[var(--text-muted)]" title="Open full page">
                  <Maximize2 className="w-4 h-4" />
                </Link>
                <button type="button" onClick={() => setOpen(false)} className="p-2 rounded-[var(--radius)] hover:bg-[var(--surface-hover)] cursor-pointer">
                  <X className="w-4 h-4 text-[var(--text-muted)]" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <ChatMessage key={i} role={msg.role} content={msg.content} />
              ))}
              {loading && <p className="text-caption animate-pulse">Thinking...</p>}
              <div ref={bottomRef} />
            </div>
            <ChatComposer
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onSend={() => send()}
              loading={loading}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
