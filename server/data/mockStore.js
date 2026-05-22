const bcrypt = require('bcryptjs');

const users = [
  { id: 'b1000000-0000-0000-0000-000000000001', email: 'admin@nexuslearn.com', password_hash: '', full_name: 'Alex Admin', avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin', role: 'admin', bio: 'Platform administrator', xp: 5000, streak: 30, theme: 'dark', created_at: new Date().toISOString() },
  { id: 'b1000000-0000-0000-0000-000000000002', email: 'sarah@nexuslearn.com', password_hash: '', full_name: 'Sarah Chen', avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', role: 'teacher', bio: 'Senior Full-Stack Developer', xp: 3200, streak: 15, theme: 'dark', created_at: new Date().toISOString() },
  { id: 'b1000000-0000-0000-0000-000000000003', email: 'mike@nexuslearn.com', password_hash: '', full_name: 'Mike Johnson', avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike', role: 'teacher', bio: 'AI Researcher', xp: 2800, streak: 12, theme: 'dark', created_at: new Date().toISOString() },
  { id: 'b1000000-0000-0000-0000-000000000004', email: 'emma@student.com', password_hash: '', full_name: 'Emma Wilson', avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma', role: 'student', bio: 'Aspiring developer', xp: 1250, streak: 7, theme: 'dark', created_at: new Date().toISOString() },
  { id: 'b1000000-0000-0000-0000-000000000005', email: 'james@student.com', password_hash: '', full_name: 'James Park', avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james', role: 'student', bio: 'Learning AI', xp: 980, streak: 5, theme: 'dark', created_at: new Date().toISOString() },
  { id: 'b1000000-0000-0000-0000-000000000006', email: 'lisa@student.com', password_hash: '', full_name: 'Lisa Garcia', avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa', role: 'student', bio: 'UX enthusiast', xp: 2100, streak: 14, theme: 'dark', created_at: new Date().toISOString() },
];

const categories = [
  { id: 'a1000000-0000-0000-0000-000000000001', name: 'Web Development', slug: 'web-development', icon: 'Code', color: '#6366f1', course_count: 3 },
  { id: 'a1000000-0000-0000-0000-000000000002', name: 'Data Science', slug: 'data-science', icon: 'BarChart3', color: '#8b5cf6', course_count: 2 },
  { id: 'a1000000-0000-0000-0000-000000000003', name: 'AI & Machine Learning', slug: 'ai-ml', icon: 'Brain', color: '#06b6d4', course_count: 2 },
  { id: 'a1000000-0000-0000-0000-000000000004', name: 'Design', slug: 'design', icon: 'Palette', color: '#ec4899', course_count: 1 },
  { id: 'a1000000-0000-0000-0000-000000000005', name: 'Business', slug: 'business', icon: 'Briefcase', color: '#f59e0b', course_count: 1 },
];

const courses = [
  { id: 'c1000000-0000-0000-0000-000000000001', title: 'Modern React & TypeScript Mastery', slug: 'modern-react-typescript', description: 'Master React 19, TypeScript, and modern patterns.', thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800', instructor_id: 'b1000000-0000-0000-0000-000000000002', category_id: 'a1000000-0000-0000-0000-000000000001', level: 'intermediate', duration_hours: 24, price: 49.99, rating: 4.8, enrollment_count: 1240, is_published: true },
  { id: 'c1000000-0000-0000-0000-000000000002', title: 'Node.js Backend Development', slug: 'nodejs-backend', description: 'Build scalable REST APIs with Express and PostgreSQL.', thumbnail_url: 'https://images.unsplash.com/photo-1627398242454-45a146af2479?w=800', instructor_id: 'b1000000-0000-0000-0000-000000000002', category_id: 'a1000000-0000-0000-0000-000000000001', level: 'intermediate', duration_hours: 18, price: 39.99, rating: 4.7, enrollment_count: 890, is_published: true },
  { id: 'c1000000-0000-0000-0000-000000000003', title: 'Python for Data Science', slug: 'python-data-science', description: 'Learn pandas, numpy, matplotlib, and scikit-learn.', thumbnail_url: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800', instructor_id: 'b1000000-0000-0000-0000-000000000003', category_id: 'a1000000-0000-0000-0000-000000000002', level: 'beginner', duration_hours: 30, price: 59.99, rating: 4.9, enrollment_count: 2100, is_published: true },
  { id: 'c1000000-0000-0000-0000-000000000004', title: 'Deep Learning Fundamentals', slug: 'deep-learning-fundamentals', description: 'Neural networks, CNNs, RNNs, and transformers.', thumbnail_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', instructor_id: 'b1000000-0000-0000-0000-000000000003', category_id: 'a1000000-0000-0000-0000-000000000003', level: 'advanced', duration_hours: 40, price: 79.99, rating: 4.6, enrollment_count: 650, is_published: true },
  { id: 'c1000000-0000-0000-0000-000000000005', title: 'UI/UX Design Principles', slug: 'ui-ux-design', description: 'Design beautiful interfaces with Figma.', thumbnail_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', instructor_id: 'b1000000-0000-0000-0000-000000000002', category_id: 'a1000000-0000-0000-0000-000000000004', level: 'beginner', duration_hours: 12, price: 29.99, rating: 4.5, enrollment_count: 780, is_published: true },
  { id: 'c1000000-0000-0000-0000-000000000006', title: 'Startup & Product Management', slug: 'startup-product-mgmt', description: 'From idea to launch.', thumbnail_url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800', instructor_id: 'b1000000-0000-0000-0000-000000000003', category_id: 'a1000000-0000-0000-0000-000000000005', level: 'beginner', duration_hours: 8, price: 24.99, rating: 4.4, enrollment_count: 420, is_published: true },
];

const lessons = [
  { id: 'd1000000-0000-0000-0000-000000000001', course_id: 'c1000000-0000-0000-0000-000000000001', title: 'Introduction to React 19', description: 'Overview of React ecosystem', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 15, order_index: 1, is_preview: true },
  { id: 'd1000000-0000-0000-0000-000000000002', course_id: 'c1000000-0000-0000-0000-000000000001', title: 'Components & JSX Deep Dive', description: 'Functional components', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 25, order_index: 2, is_preview: false },
  { id: 'd1000000-0000-0000-0000-000000000003', course_id: 'c1000000-0000-0000-0000-000000000001', title: 'State Management with Hooks', description: 'useState, useReducer', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 30, order_index: 3, is_preview: false },
  { id: 'd1000000-0000-0000-0000-000000000004', course_id: 'c1000000-0000-0000-0000-000000000001', title: 'TypeScript Integration', description: 'Types and generics', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 35, order_index: 4, is_preview: false },
  { id: 'd1000000-0000-0000-0000-000000000005', course_id: 'c1000000-0000-0000-0000-000000000002', title: 'Express.js Fundamentals', description: 'Routing and middleware', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 20, order_index: 1, is_preview: true },
  { id: 'd1000000-0000-0000-0000-000000000006', course_id: 'c1000000-0000-0000-0000-000000000002', title: 'PostgreSQL & ORM Patterns', description: 'Database design', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 28, order_index: 2, is_preview: false },
  { id: 'd1000000-0000-0000-0000-000000000007', course_id: 'c1000000-0000-0000-0000-000000000003', title: 'Python Basics for Data', description: 'Variables and loops', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 22, order_index: 1, is_preview: true },
  { id: 'd1000000-0000-0000-0000-000000000008', course_id: 'c1000000-0000-0000-0000-000000000003', title: 'Pandas DataFrames', description: 'Data analysis', video_url: 'https://www.youtube.com/embed/dGcsHMXbSOA', duration_minutes: 32, order_index: 2, is_preview: false },
];

let enrollments = [
  { id: '1', user_id: 'b1000000-0000-0000-0000-000000000004', course_id: 'c1000000-0000-0000-0000-000000000001', progress_percent: 50 },
  { id: '2', user_id: 'b1000000-0000-0000-0000-000000000004', course_id: 'c1000000-0000-0000-0000-000000000003', progress_percent: 25 },
  { id: '3', user_id: 'b1000000-0000-0000-0000-000000000005', course_id: 'c1000000-0000-0000-0000-000000000001', progress_percent: 75 },
];

let lessonProgress = [
  { user_id: 'b1000000-0000-0000-0000-000000000004', lesson_id: 'd1000000-0000-0000-0000-000000000001', completed: true },
  { user_id: 'b1000000-0000-0000-0000-000000000004', lesson_id: 'd1000000-0000-0000-0000-000000000002', completed: true },
];

const quizzes = [
  { id: 'e1000000-0000-0000-0000-000000000001', course_id: 'c1000000-0000-0000-0000-000000000001', title: 'React Fundamentals Quiz', questions: [{ id: 1, question: 'What hook manages component state?', options: ['useEffect', 'useState', 'useContext', 'useMemo'], correct: 1 }, { id: 2, question: 'JSX stands for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extension'], correct: 0 }], passing_score: 70, xp_reward: 50 },
];

let notifications = [
  { id: '1', user_id: 'b1000000-0000-0000-0000-000000000004', title: 'Welcome to NexusLearn!', message: 'Start your learning journey today.', type: 'info', is_read: false, link: '/dashboard', created_at: new Date().toISOString() },
  { id: '2', user_id: 'b1000000-0000-0000-0000-000000000004', title: '7-Day Streak!', message: 'You earned 50 XP.', type: 'achievement', is_read: false, link: '/leaderboard', created_at: new Date().toISOString() },
];

const chatRooms = [
  { id: 'f1000000-0000-0000-0000-000000000001', name: 'Global Community', course_id: null, is_global: true },
  { id: 'f1000000-0000-0000-0000-000000000002', name: 'React Course Discussion', course_id: 'c1000000-0000-0000-0000-000000000001', is_global: false },
];

let chatMessages = [
  { id: '1', room_id: 'f1000000-0000-0000-0000-000000000001', user_id: 'b1000000-0000-0000-0000-000000000004', content: 'Hey everyone! Just started the React course 🚀', full_name: 'Emma Wilson', avatar_url: users[3].avatar_url, created_at: new Date().toISOString() },
  { id: '2', room_id: 'f1000000-0000-0000-0000-000000000001', user_id: 'b1000000-0000-0000-0000-000000000005', content: 'Welcome Emma! The AI tutor is super helpful.', full_name: 'James Park', avatar_url: users[4].avatar_url, created_at: new Date().toISOString() },
];

let notes = [
  { id: '1', user_id: 'b1000000-0000-0000-0000-000000000004', course_id: 'c1000000-0000-0000-0000-000000000001', lesson_id: 'd1000000-0000-0000-0000-000000000001', content: 'React 19 introduces new concurrent features', course_title: 'Modern React & TypeScript Mastery', lesson_title: 'Introduction to React 19', created_at: new Date().toISOString() },
];

let certificates = [
  { id: '1', user_id: 'b1000000-0000-0000-0000-000000000006', course_id: 'c1000000-0000-0000-0000-000000000005', certificate_code: 'NEX-UX-2024-LISA-001', course_title: 'UI/UX Design Principles', full_name: 'Lisa Garcia', issued_at: new Date().toISOString() },
];

let aiConversations = [];
let passwordHash = null;

async function initPasswords() {
  passwordHash = await bcrypt.hash('Password123!', 10);
  users.forEach((u) => { u.password_hash = passwordHash; });
}

function enrichCourse(c) {
  const instructor = users.find((u) => u.id === c.instructor_id);
  const cat = categories.find((cat) => cat.id === c.category_id);
  return {
    ...c,
    instructor_name: instructor?.full_name,
    instructor_avatar: instructor?.avatar_url,
    instructor_bio: instructor?.bio,
    category_name: cat?.name,
    category_slug: cat?.slug,
    category_color: cat?.color,
  };
}

function getUser(id) {
  const u = users.find((x) => x.id === id);
  if (!u) return null;
  const { password_hash, ...safe } = u;
  return safe;
}

module.exports = {
  initPasswords,
  users, categories, courses, lessons,
  get enrollments() { return enrollments; },
  get lessonProgress() { return lessonProgress; },
  get quizzes() { return quizzes; },
  get notifications() { return notifications; },
  chatRooms,
  get chatMessages() { return chatMessages; },
  get notes() { return notes; },
  get certificates() { return certificates; },
  get aiConversations() { return aiConversations; },
  enrichCourse, getUser,
};
