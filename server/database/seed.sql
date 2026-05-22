-- NexusLearn Sample Data
-- Password for all users: Password123!

-- bcrypt hash for Password123!
-- $2a$10$rQZ8K8Y8Y8Y8Y8Y8Y8Y8Yu (we'll use a real hash in seed script)

INSERT INTO categories (id, name, slug, icon, color, course_count) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Web Development', 'web-development', 'Code', '#6366f1', 3),
  ('a1000000-0000-0000-0000-000000000002', 'Data Science', 'data-science', 'BarChart3', '#8b5cf6', 2),
  ('a1000000-0000-0000-0000-000000000003', 'AI & Machine Learning', 'ai-ml', 'Brain', '#06b6d4', 2),
  ('a1000000-0000-0000-0000-000000000004', 'Design', 'design', 'Palette', '#ec4899', 1),
  ('a1000000-0000-0000-0000-000000000005', 'Business', 'business', 'Briefcase', '#f59e0b', 1);

-- Users (password_hash set by seed.js script)
INSERT INTO users (id, email, password_hash, full_name, avatar_url, role, bio, xp, streak) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'admin@nexuslearn.com', '$2a$10$placeholder', 'Alex Admin', 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin', 'admin', 'Platform administrator', 5000, 30),
  ('b1000000-0000-0000-0000-000000000002', 'sarah@nexuslearn.com', '$2a$10$placeholder', 'Sarah Chen', 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', 'teacher', 'Senior Full-Stack Developer & Educator', 3200, 15),
  ('b1000000-0000-0000-0000-000000000003', 'mike@nexuslearn.com', '$2a$10$placeholder', 'Mike Johnson', 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike', 'teacher', 'AI Researcher & Data Scientist', 2800, 12),
  ('b1000000-0000-0000-0000-000000000004', 'emma@student.com', '$2a$10$placeholder', 'Emma Wilson', 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma', 'student', 'Aspiring developer', 1250, 7),
  ('b1000000-0000-0000-0000-000000000005', 'james@student.com', '$2a$10$placeholder', 'James Park', 'https://api.dicebear.com/7.x/avataaars/svg?seed=james', 'student', 'Learning AI and web dev', 980, 5),
  ('b1000000-0000-0000-0000-000000000006', 'lisa@student.com', '$2a$10$placeholder', 'Lisa Garcia', 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa', 'student', 'UX enthusiast', 2100, 14);

INSERT INTO courses (id, title, slug, description, thumbnail_url, instructor_id, category_id, level, duration_hours, price, rating, enrollment_count, is_published) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Modern React & TypeScript Mastery', 'modern-react-typescript', 'Master React 19, TypeScript, and modern patterns. Build production apps with hooks, context, and performance optimization.', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800', 'b1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000001', 'intermediate', 24, 49.99, 4.8, 1240, true),
  ('c1000000-0000-0000-0000-000000000002', 'Node.js Backend Development', 'nodejs-backend', 'Build scalable REST APIs with Express, PostgreSQL, JWT auth, and real-time features using Socket.io.', 'https://images.unsplash.com/photo-1627398242454-45a146af2479?w=800', 'b1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000001', 'intermediate', 18, 39.99, 4.7, 890, true),
  ('c1000000-0000-0000-0000-000000000003', 'Python for Data Science', 'python-data-science', 'Learn pandas, numpy, matplotlib, and scikit-learn. Analyze real datasets and build ML models.', 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800', 'b1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000002', 'beginner', 30, 59.99, 4.9, 2100, true),
  ('c1000000-0000-0000-0000-000000000004', 'Deep Learning Fundamentals', 'deep-learning-fundamentals', 'Neural networks, CNNs, RNNs, and transformers. Hands-on with TensorFlow and PyTorch.', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 'b1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000003', 'advanced', 40, 79.99, 4.6, 650, true),
  ('c1000000-0000-0000-0000-000000000005', 'UI/UX Design Principles', 'ui-ux-design', 'Design beautiful interfaces with Figma. Learn typography, color theory, and user research.', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', 'b1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000004', 'beginner', 12, 29.99, 4.5, 780, true),
  ('c1000000-0000-0000-0000-000000000006', 'Startup & Product Management', 'startup-product-mgmt', 'From idea to launch. Lean startup, agile, metrics, and growth strategies.', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800', 'b1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000005', 'beginner', 8, 24.99, 4.4, 420, true);

INSERT INTO lessons (id, course_id, title, description, video_url, duration_minutes, order_index, is_preview) VALUES
  ('d1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001', 'Introduction to React 19', 'Overview of React ecosystem and setup', 'https://www.youtube.com/embed/dGcsHMXbSOA', 15, 1, true),
  ('d1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000001', 'Components & JSX Deep Dive', 'Functional components and JSX patterns', 'https://www.youtube.com/embed/dGcsHMXbSOA', 25, 2, false),
  ('d1000000-0000-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000001', 'State Management with Hooks', 'useState, useReducer, and custom hooks', 'https://www.youtube.com/embed/dGcsHMXbSOA', 30, 3, false),
  ('d1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000001', 'TypeScript Integration', 'Types, interfaces, and generics in React', 'https://www.youtube.com/embed/dGcsHMXbSOA', 35, 4, false),
  ('d1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000002', 'Express.js Fundamentals', 'Routing, middleware, and error handling', 'https://www.youtube.com/embed/dGcsHMXbSOA', 20, 1, true),
  ('d1000000-0000-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000002', 'PostgreSQL & ORM Patterns', 'Database design and queries', 'https://www.youtube.com/embed/dGcsHMXbSOA', 28, 2, false),
  ('d1000000-0000-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000003', 'Python Basics for Data', 'Variables, loops, and data structures', 'https://www.youtube.com/embed/dGcsHMXbSOA', 22, 1, true),
  ('d1000000-0000-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000003', 'Pandas DataFrames', 'Loading, cleaning, and analyzing data', 'https://www.youtube.com/embed/dGcsHMXbSOA', 32, 2, false);

INSERT INTO enrollments (user_id, course_id, progress_percent) VALUES
  ('b1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000001', 50),
  ('b1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000003', 25),
  ('b1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000001', 75),
  ('b1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000002', 30),
  ('b1000000-0000-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000004', 100);

INSERT INTO lesson_progress (user_id, lesson_id, completed, watch_time_seconds) VALUES
  ('b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000001', true, 900),
  ('b1000000-0000-0000-0000-000000000004', 'd1000000-0000-0000-0000-000000000002', true, 1500),
  ('b1000000-0000-0000-0000-000000000005', 'd1000000-0000-0000-0000-000000000001', true, 900),
  ('b1000000-0000-0000-0000-000000000005', 'd1000000-0000-0000-0000-000000000002', true, 1500),
  ('b1000000-0000-0000-0000-000000000005', 'd1000000-0000-0000-0000-000000000003', true, 1800);

INSERT INTO quizzes (id, course_id, title, questions, passing_score, xp_reward) VALUES
  ('e1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001', 'React Fundamentals Quiz',
   '[{"id":1,"question":"What hook manages component state?","options":["useEffect","useState","useContext","useMemo"],"correct":1},{"id":2,"question":"JSX stands for?","options":["JavaScript XML","Java Syntax Extension","JSON XML","JavaScript Extension"],"correct":0},{"id":3,"question":"Which method prevents unnecessary re-renders?","options":["useCallback","useState","useRef","useId"],"correct":0}]',
   70, 50),
  ('e1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000003', 'Python Data Science Quiz',
   '[{"id":1,"question":"Which library is used for data manipulation?","options":["NumPy","Pandas","Matplotlib","Scikit-learn"],"correct":1},{"id":2,"question":"A DataFrame is similar to?","options":["A list","A spreadsheet","A dictionary only","A tuple"],"correct":1}]',
   70, 50);

INSERT INTO chat_rooms (id, name, course_id, is_global) VALUES
  ('f1000000-0000-0000-0000-000000000001', 'Global Community', NULL, true),
  ('f1000000-0000-0000-0000-000000000002', 'React Course Discussion', 'c1000000-0000-0000-0000-000000000001', false);

INSERT INTO chat_messages (room_id, user_id, content) VALUES
  ('f1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000004', 'Hey everyone! Just started the React course 🚀'),
  ('f1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000005', 'Welcome Emma! The AI tutor is super helpful.'),
  ('f1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000002', 'Feel free to ask questions about Lesson 2 here!');

INSERT INTO notifications (user_id, title, message, type, link) VALUES
  ('b1000000-0000-0000-0000-000000000004', 'Welcome to NexusLearn!', 'Start your learning journey today.', 'info', '/dashboard'),
  ('b1000000-0000-0000-0000-000000000004', '7-Day Streak!', 'Keep it up! You earned 50 XP.', 'achievement', '/leaderboard'),
  ('b1000000-0000-0000-0000-000000000005', 'New Quiz Available', 'React Fundamentals Quiz is ready.', 'info', '/courses/modern-react-typescript');

INSERT INTO notes (user_id, course_id, lesson_id, content, timestamp_seconds) VALUES
  ('b1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000001', 'React 19 introduces new concurrent features', 120),
  ('b1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000002', 'Remember: components must start with uppercase', 300);

INSERT INTO certificates (user_id, course_id, certificate_code) VALUES
  ('b1000000-0000-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000005', 'NEX-UX-2024-LISA-001');
