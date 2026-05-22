import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Copy, Check, AlertCircle } from 'lucide-react';
import { formatMarkdown } from '../../lib/formatMarkdown';
import { cn } from '../../lib/cn';
import { staggerItem } from '../../lib/motion';

function formatTime(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function highlightCode(code, lang) {
  if (!code) return '';
  
  const l = lang ? lang.toLowerCase() : '';
  if (l === 'javascript' || l === 'js' || l === 'typescript' || l === 'ts') {
    return code
      // Keywords
      .replace(/\b(const|let|var|function|return|import|export|default|from|as|class|extends|new|this|async|await|try|catch|finally|if|else|for|while|do|switch|case|break|continue|typeof|instanceof)\b/g, '<span class="text-cyan-400 font-bold">$1</span>')
      // Booleans / Constants
      .replace(/\b(true|false|null|undefined)\b/g, '<span class="text-amber-400 font-semibold">$1</span>')
      // Strings
      .replace(/(["'`])(.*?)\1/g, '<span class="text-emerald-400">$1$2$1</span>')
      // Comments
      .replace(/(\/\/.*)/g, '<span class="text-slate-500 italic">$1</span>');
  }
  if (l === 'css' || l === 'scss') {
    return code
      // Properties
      .replace(/([a-zA-Z-]+)\s*:/g, '<span class="text-indigo-400">$1</span>:')
      // Values
      .replace(/:\s*([^;]+);/g, ': <span class="text-emerald-400">$1</span>;')
      // Comments
      .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-slate-500 italic">$1</span>');
  }
  if (l === 'html' || l === 'xml') {
    return code
      // Tags
      .replace(/(&lt;\/?[a-zA-Z0-9:-]+)/g, '<span class="text-indigo-400 font-semibold">$1</span>')
      // Attributes
      .replace(/([a-zA-Z:-]+)=/g, '<span class="text-amber-400">$1</span>=')
      // Strings
      .replace(/(["'])(.*?)\1/g, '<span class="text-emerald-400">$1$2$1</span>')
      // Comments
      .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="text-slate-500 italic">$1</span>');
  }
  return code;
}

function CodeBlock({ html, lang }) {
  const [copied, setCopied] = useState(false);
  const match = html.match(/<code>([\s\S]*?)<\/code>/);
  const rawCode = match
    ? match[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    : '';

  const copy = async () => {
    await navigator.clipboard.writeText(rawCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlighted = match ? highlightCode(match[1], lang) : '';

  return (
    <div className="relative group my-5 rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border-strong)] bg-[#0d0f1b] shadow-lg shadow-[var(--glow)]/5">
      {/* Top window bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#080911] border-b border-white/5 select-none">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <div className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
          {lang || 'code'}
        </div>
        <button
          type="button"
          onClick={copy}
          className="p-1.5 rounded-[var(--radius-sm)] bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer flex items-center gap-1 text-slate-300 hover:text-white"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[var(--success)]" />
              <span className="text-[10px] font-semibold text-[var(--success)]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span className="text-[10px] font-semibold">Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="!m-0 p-4 overflow-x-auto bg-[#0d0f1b] text-slate-300 font-mono text-xs leading-relaxed max-h-[400px]">
        <code className="block" dangerouslySetInnerHTML={{ __html: highlighted || (match ? match[1] : '') }} />
      </pre>
    </div>
  );
}

export default function ChatMessage({ role, content, createdAt, isError, onCopy }) {
  const isUser = role === 'user';
  const [copied, setCopied] = useState(false);
  const html = !isUser && !isError ? formatMarkdown(content) : null;
  const parts = html ? html.split(/(<pre[\s\S]*?<\/pre>)/g).filter(Boolean) : [];

  const copyMessage = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      variants={staggerItem}
      initial="initial"
      animate="animate"
      className={cn('flex gap-3 group/msg', isUser && 'flex-row-reverse')}
    >
      <div
        className={cn(
          'w-8 h-8 rounded-full shrink-0 flex items-center justify-center border',
          isUser
            ? 'bg-[var(--bg-subtle)] border-[var(--border)]'
            : isError
              ? 'bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-900'
              : 'bg-[var(--primary-muted)] border-blue-200 dark:border-blue-900'
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-[var(--text-muted)]" strokeWidth={1.75} />
        ) : isError ? (
          <AlertCircle className="w-4 h-4 text-red-500" strokeWidth={1.75} />
        ) : (
          <Bot className="w-4 h-4 text-[var(--primary)]" strokeWidth={1.75} />
        )}
      </div>

      <div className={cn('flex flex-col gap-1 min-w-0 max-w-[min(85%,640px)]', isUser && 'items-end')}>
        <div className="flex items-center gap-2">
          <span className="text-caption font-medium">{isUser ? 'You' : 'NexusAI'}</span>
          {createdAt && <span className="text-caption opacity-70">{formatTime(createdAt)}</span>}
        </div>
        <div
          className={cn(
            'relative rounded-[var(--radius-lg)] px-4 py-3 text-sm leading-relaxed',
            isUser
              ? 'bg-[var(--primary)] text-white rounded-br-sm'
              : isError
                ? 'bg-red-50 border border-red-200 text-red-700 dark:bg-red-950/30 dark:border-red-900 dark:text-red-300 rounded-bl-sm'
                : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] rounded-bl-sm'
          )}
        >
          {isUser || isError ? (
            <p className="whitespace-pre-wrap">{content}</p>
          ) : (
            <div className="prose-chat">
              {parts.map((part, i) => {
                if (part.startsWith('<pre')) {
                  const match = part.match(/data-lang="([^"]*)"/);
                  const lang = match ? match[1] : '';
                  return <CodeBlock key={i} html={part} lang={lang} />;
                }
                return <div key={i} dangerouslySetInnerHTML={{ __html: part }} />;
              })}
            </div>
          )}
          <button
            type="button"
            onClick={copyMessage}
            className={cn(
              'absolute -top-2 opacity-0 group-hover/msg:opacity-100 focus:opacity-100',
              'p-1 rounded-[var(--radius-sm)] bg-[var(--surface)] border border-[var(--border)] shadow-sm transition-opacity cursor-pointer',
              isUser ? '-left-8' : '-right-8'
            )}
            aria-label="Copy message"
          >
            {copied ? <Check className="w-3 h-3 text-[var(--success)]" /> : <Copy className="w-3 h-3 text-[var(--text-muted)]" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
