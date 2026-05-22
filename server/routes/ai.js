const express = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const knowledgeBase = {
  react: 'React is a JavaScript library for building UIs. Key concepts: components, JSX, hooks (useState, useEffect), virtual DOM, and one-way data flow.',
  typescript: 'TypeScript adds static typing to JavaScript. Use interfaces for objects, generics for reusable types, and strict mode for better safety.',
  node: 'Node.js runs JavaScript on the server. Express is the popular framework for REST APIs. Use middleware for auth, logging, and validation.',
  python: 'Python is great for data science. Use Pandas for DataFrames, NumPy for arrays, Matplotlib for charts, and scikit-learn for ML.',
  default: 'I am NexusAI, your learning assistant. I can help explain course concepts, debug code, suggest study plans, and answer questions about your courses.',
};

function generateAIResponse(message, courseContext) {
  const lower = message.toLowerCase();
  const topics = Object.keys(knowledgeBase).filter((k) => k !== 'default' && lower.includes(k));
  const topic = topics[0] || 'default';
  let response = knowledgeBase[topic];

  if (lower.includes('quiz') || lower.includes('test')) {
    response += '\n\nTip: Complete lessons first, then take the AI-generated quiz to earn XP. Aim for 70%+ to pass!';
  }
  if (lower.includes('certificate')) {
    response += '\n\nCertificates are automatically issued when you complete 100% of a course. Check your profile to download them.';
  }
  if (lower.includes('streak') || lower.includes('xp')) {
    response += '\n\nEarn XP by completing lessons (+10 XP), passing quizzes (+50 XP), and finishing courses (+100 XP). Maintain daily streaks for bonus rewards!';
  }
  if (courseContext) {
    response = `Regarding "${courseContext}":\n\n${response}`;
  }
  if (lower.includes('hello') || lower.includes('hi')) {
    response = "Hello! I'm NexusAI 🚀 Ready to help you learn. What topic would you like to explore today?";
  }
  if (lower.includes('explain') || lower.includes('what is')) {
    response += '\n\nWould you like me to break this down further or provide a code example?';
  }
  return response;
}

router.post('/chat', authenticate, async (req, res) => {
  try {
    const { message, course_id, course_title } = req.body;
    if (!message?.trim()) return res.status(400).json({ error: 'Message required' });

    const aiResponse = generateAIResponse(message, course_title);

    let convId;
    const existing = await db.query(
      'SELECT id, messages FROM ai_conversations WHERE user_id = $1 AND course_id IS NOT DISTINCT FROM $2 ORDER BY updated_at DESC LIMIT 1',
      [req.user.id, course_id || null]
    );

    const newMessages = [
      ...(existing.rows[0]?.messages || []),
      { role: 'user', content: message, timestamp: new Date() },
      { role: 'assistant', content: aiResponse, timestamp: new Date() },
    ].slice(-50);

    if (existing.rows[0]) {
      await db.query(
        'UPDATE ai_conversations SET messages = $1, updated_at = NOW() WHERE id = $2',
        [JSON.stringify(newMessages), existing.rows[0].id]
      );
      convId = existing.rows[0].id;
    } else {
      const result = await db.query(
        'INSERT INTO ai_conversations (user_id, course_id, messages) VALUES ($1, $2, $3) RETURNING id',
        [req.user.id, course_id || null, JSON.stringify(newMessages)]
      );
      convId = result.rows[0].id;
    }

    res.json({ response: aiResponse, conversation_id: convId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/generate-quiz', authenticate, async (req, res) => {
  try {
    const { course_id, topic, count = 5 } = req.body;
    const templates = [
      { question: `What is a core concept of ${topic || 'this subject'}?`, options: ['Option A', 'Option B', 'Option C', 'Option D'], correct: 0 },
      { question: `Which approach is best practice in ${topic || 'this field'}?`, options: ['Approach 1', 'Approach 2', 'Approach 3', 'Approach 4'], correct: 1 },
      { question: `True or False: Understanding fundamentals is essential in ${topic || 'learning'}.`, options: ['True', 'False'], correct: 0 },
      { question: `What tool is commonly used for ${topic || 'development'}?`, options: ['Tool A', 'Tool B', 'Tool C', 'Tool D'], correct: 2 },
      { question: `How would you optimize performance in ${topic || 'applications'}?`, options: ['Method 1', 'Method 2', 'Method 3', 'Method 4'], correct: 1 },
    ];

    const questions = templates.slice(0, Math.min(count, 10)).map((q, i) => ({
      id: i + 1,
      question: q.question,
      options: q.options,
      correct: q.correct,
      ai_generated: true,
    }));

    if (course_id) {
      await db.query(
        `INSERT INTO quizzes (course_id, title, questions, passing_score, xp_reward)
         VALUES ($1, $2, $3, 70, 50) RETURNING *`,
        [course_id, `AI Quiz: ${topic || 'General'}`, JSON.stringify(questions)]
      );
    }

    res.json({ questions, title: `AI Generated Quiz - ${topic || 'General Knowledge'}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/conversations', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, course_id, messages, updated_at FROM ai_conversations WHERE user_id = $1 ORDER BY updated_at DESC LIMIT 10',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
