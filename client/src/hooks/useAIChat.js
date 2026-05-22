import { useState, useRef, useEffect, useCallback } from 'react';
import { aiAPI } from '../services/api';

const WELCOME = "Hi! I'm NexusAI — your learning assistant. Ask about any course, concept, or study strategy.";

export function useAIChat({ courseId, courseTitle, initialMessage } = {}) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: initialMessage || WELCOME, createdAt: Date.now() },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = useCallback(async (text) => {
    const userMsg = (text || input).trim();
    if (!userMsg || loading) return;
    setInput('');
    setError(null);
    const now = Date.now();
    setMessages((m) => [...m, { role: 'user', content: userMsg, createdAt: now }]);
    setLoading(true);
    try {
      const { data } = await aiAPI.chat({
        message: userMsg,
        course_id: courseId,
        course_title: courseTitle,
      });
      setMessages((m) => [...m, { role: 'assistant', content: data.response, createdAt: Date.now() }]);
    } catch (err) {
      const msg = err.response?.data?.error || 'Could not get a response. Please try again.';
      setError(msg);
      setMessages((m) => [...m, { role: 'assistant', content: msg, createdAt: Date.now(), isError: true }]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, courseId, courseTitle]);

  const clear = useCallback(() => {
    setMessages([{ role: 'assistant', content: WELCOME, createdAt: Date.now() }]);
    setError(null);
  }, []);

  return { messages, input, setInput, loading, error, send, clear, bottomRef };
}
