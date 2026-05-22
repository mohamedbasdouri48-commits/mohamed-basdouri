const useMock = () => process.env.USE_MOCK_DB === 'true';

let pool = null;
let mockReady = false;

if (!useMock()) {
  const { Pool } = require('pg');
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });
  pool.on('error', (err) => console.error('Unexpected DB error', err));
}

async function ensureMock() {
  if (!mockReady) {
    const store = require('../data/mockStore');
    await store.initPasswords();
    mockReady = true;
  }
}

async function mockQuery(text, params = []) {
  await ensureMock();
  const s = require('../data/mockStore');
  const t = text.replace(/\s+/g, ' ').trim().toLowerCase();

  if (t === 'select 1') return { rows: [{ '?column?': 1 }] };

  if (t.startsWith('select * from categories')) return { rows: [...s.categories] };

  if (t.includes('instructor_name') && t.includes('from courses')) {
    let list = s.courses.filter((c) => c.is_published).map(s.enrichCourse);
    let pi = 0;
    if (t.includes('cat.slug') && params[pi]) { list = list.filter((c) => c.category_slug === params[pi]); pi++; }
    if (t.includes('c.level =') && params[pi]) { list = list.filter((c) => c.level === params[pi]); pi++; }
    if (t.includes('c.title ilike') && params[pi]) {
      const q = String(params[pi]).replace(/%/g, '').toLowerCase();
      list = list.filter((c) => c.title.toLowerCase().includes(q) || (c.description || '').toLowerCase().includes(q));
      pi++;
    }
    return { rows: list };
  }

  if (t.includes('from users') && t.includes('email =')) {
    const u = s.users.find((x) => x.email === (params[0] || '').toLowerCase());
    return { rows: u ? [{ ...u }] : [] };
  }
  if (t.includes('from users where id')) {
    const u = s.getUser(params[0]);
    return { rows: u ? [u] : [] };
  }
  if (t.includes('insert into users')) {
    const nu = { id: `u-${Date.now()}`, email: params[0], password_hash: params[1], full_name: params[2], role: params[3], avatar_url: null, xp: 0, streak: 0, theme: 'dark', bio: '', created_at: new Date().toISOString() };
    s.users.push(nu);
    const { password_hash, ...safe } = nu;
    return { rows: [safe] };
  }
  if (t.includes('update users set') && t.includes('where id')) {
    const u = s.users.find((x) => x.id === params[params.length - 1]);
    if (u) {
      if (params[0]) u.full_name = params[0];
      if (params[1]) u.bio = params[1];
      if (params[2]) u.avatar_url = params[2];
      if (params[3]) u.theme = params[3];
      if (t.includes('xp = xp +')) u.xp += Number(params[0]);
    }
    return { rows: u ? [s.getUser(u.id)] : [] };
  }
  if (t.includes('count(*) from users')) return { rows: [{ count: String(s.users.length) }] };
  if (t.includes('group by role')) {
    const roles = {};
    s.users.forEach((u) => { roles[u.role] = (roles[u.role] || 0) + 1; });
    return { rows: Object.entries(roles).map(([role, count]) => ({ role, count: String(count) })) };
  }
  if (t.includes('from users') && t.includes('order by xp')) {
    return { rows: s.users.filter((u) => u.role === 'student').sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...s.getUser(u.id), rank: String(i + 1) })) };
  }
  if (t.includes('from users') && t.includes('order by created_at')) {
    return { rows: s.users.map((u) => ({ id: u.id, email: u.email, full_name: u.full_name, role: u.role, xp: u.xp, created_at: u.created_at })) };
  }
  if (t.includes('full_name ilike')) {
    return { rows: s.users.filter((u) => u.full_name.toLowerCase().includes(params[0].replace(/%/g, '').toLowerCase())).slice(0, 5).map((u) => ({ id: u.id, full_name: u.full_name, avatar_url: u.avatar_url, role: u.role })) };
  }

  if (t.includes('from categories')) return { rows: [...s.categories] };

  if (t.includes('from courses') && t.includes('is_published')) {
    let list = s.courses.filter((c) => c.is_published).map(s.enrichCourse);
    const catIdx = t.indexOf('cat.slug');
    const levelIdx = t.indexOf('c.level');
    const searchIdx = t.indexOf('c.title ilike');
    let pi = 0;
    if (catIdx > -1 && params[pi]) { list = list.filter((c) => c.category_slug === params[pi]); pi++; }
    if (levelIdx > -1 && params[pi]) { list = list.filter((c) => c.level === params[pi]); pi++; }
    if (searchIdx > -1 && params[pi]) {
      const q = params[pi].replace(/%/g, '').toLowerCase();
      list = list.filter((c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }
    return { rows: list };
  }
  if (t.includes('where c.slug')) {
    const c = s.courses.find((x) => x.slug === params[0]);
    return { rows: c ? [s.enrichCourse(c)] : [] };
  }
  if (t.includes('from lessons where course_id')) {
    return { rows: s.lessons.filter((l) => l.course_id === params[0]).sort((a, b) => a.order_index - b.order_index) };
  }
  if (t.includes('insert into enrollments')) {
    const exists = s.enrollments.find((e) => e.user_id === params[0] && e.course_id === params[1]);
    if (!exists) s.enrollments.push({ id: String(Date.now()), user_id: params[0], course_id: params[1], progress_percent: 0 });
    const course = s.courses.find((c) => c.id === params[1]);
    if (course) course.enrollment_count++;
    return { rows: exists ? [] : [s.enrollments[s.enrollments.length - 1]] };
  }
  if (t.includes('from enrollments e') && t.includes('where e.user_id')) {
    return { rows: s.enrollments.filter((e) => e.user_id === params[0]).map((e) => ({ ...s.enrichCourse(s.courses.find((c) => c.id === e.course_id)), progress_percent: e.progress_percent, enrolled_at: new Date().toISOString() })) };
  }
  if (t.includes('instructor_id = $1 order by created_at')) {
    return { rows: s.courses.filter((c) => c.instructor_id === params[0]) };
  }
  if (t.includes('count(*) from courses')) return { rows: [{ total: String(s.courses.length), published: String(s.courses.filter((c) => c.is_published).length) }] };
  if (t.includes('count(*) from enrollments')) return { rows: [{ count: String(s.enrollments.length) }] };
  if (t.includes('sum(price')) return { rows: [{ estimated: s.courses.reduce((a, c) => a + c.price * c.enrollment_count, 0) }] };
  if (t.includes('order by enrollment_count desc limit 5')) {
    return { rows: [...s.courses].sort((a, b) => b.enrollment_count - a.enrollment_count).slice(0, 5).map((c) => ({ title: c.title, enrollment_count: c.enrollment_count, rating: c.rating })) };
  }

  if (t.includes('from lesson_progress') || t.includes('insert into lesson_progress')) {
    if (t.includes('insert')) {
      const existing = s.lessonProgress.find((p) => p.user_id === params[0] && p.lesson_id === params[1]);
      if (existing) existing.completed = params[2];
      else s.lessonProgress.push({ user_id: params[0], lesson_id: params[1], completed: params[2] });
    }
    if (t.includes('join lessons l')) {
      return { rows: s.lessonProgress.filter((p) => p.user_id === params[0]).map((p) => {
        const l = s.lessons.find((x) => x.id === p.lesson_id);
        return { ...p, title: l?.title, order_index: l?.order_index };
      }).filter((p) => s.lessons.find((l) => l.id === p.lesson_id && l.course_id === params[1])) };
    }
    if (t.includes('count(*) from lessons where course_id')) return { rows: [{ count: String(s.lessons.filter((l) => l.course_id === params[0]).length) }] };
    if (t.includes('lp.completed = true')) {
      const done = s.lessonProgress.filter((p) => p.user_id === params[0] && s.lessons.find((l) => l.id === p.lesson_id && l.course_id === params[1] && p.completed)).length;
      return { rows: [{ count: String(done) }] };
    }
  }
  if (t.includes('update enrollments set progress_percent')) {
    const e = s.enrollments.find((x) => x.user_id === params[1] && x.course_id === params[2]);
    if (e) e.progress_percent = params[0];
    return { rows: [] };
  }
  if (t.includes('select course_id from lessons')) {
    const l = s.lessons.find((x) => x.id === params[0]);
    return { rows: l ? [{ course_id: l.course_id }] : [] };
  }

  if (t.includes('from quizzes')) return { rows: t.includes('where id') ? s.quizzes.filter((q) => q.id === params[0]) : s.quizzes.filter((q) => q.course_id === params[0]) };
  if (t.includes('insert into quiz_attempts')) return { rows: [{ id: '1' }] };

  if (t.includes('from certificates')) {
    if (t.includes('certificate_code')) {
      const c = s.certificates.find((x) => x.certificate_code === params[0]);
      return { rows: c ? [c] : [] };
    }
    return { rows: s.certificates.filter((c) => c.user_id === params[0]) };
  }
  if (t.includes('insert into certificates')) return { rows: [{ id: String(Date.now()) }] };

  if (t.includes('from notifications')) return { rows: s.notifications.filter((n) => n.user_id === params[0]) };
  if (t.includes('update notifications set is_read')) return { rows: [] };

  if (t.includes('from chat_rooms')) return { rows: s.chatRooms.map((r) => ({ ...r, message_count: s.chatMessages.filter((m) => m.room_id === r.id).length })) };
  if (t.includes('from chat_messages')) return { rows: s.chatMessages.filter((m) => m.room_id === params[0]) };
  if (t.includes('insert into chat_messages')) {
    const u = s.getUser(params[1]);
    const msg = { id: String(Date.now()), room_id: params[0], user_id: params[1], content: params[2], full_name: u.full_name, avatar_url: u.avatar_url, created_at: new Date().toISOString() };
    s.chatMessages.push(msg);
    return { rows: [msg] };
  }

  if (t.includes('from notes')) return { rows: s.notes.filter((n) => n.user_id === params[0]) };
  if (t.includes('insert into notes')) {
    const course = s.courses.find((c) => c.id === params[1]);
    const lesson = s.lessons.find((l) => l.id === params[2]);
    const n = { id: String(Date.now()), user_id: params[0], course_id: params[1], lesson_id: params[2], content: params[3], course_title: course?.title, lesson_title: lesson?.title, created_at: new Date().toISOString() };
    s.notes.push(n);
    return { rows: [n] };
  }
  if (t.includes('delete from notes')) { s.notes = s.notes.filter((n) => n.id !== params[0]); return { rows: [] }; }

  if (t.includes('ai_conversations')) return { rows: [] };
  if (t.includes('insert into quizzes')) return { rows: [{ id: String(Date.now()) }] };

  if (t.includes('title ilike') || t.includes('description ilike')) {
    const q = params[0].replace(/%/g, '').toLowerCase();
    return { rows: s.courses.filter((c) => c.is_published && (c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))).map(s.enrichCourse).slice(0, 10) };
  }

  console.warn('Mock query not handled:', text.slice(0, 80));
  return { rows: [] };
}

async function query(text, params) {
  if (useMock()) return mockQuery(text, params);
  return pool.query(text, params);
}

module.exports = {
  query,
  pool,
  async testConnection() {
    if (useMock()) return true;
    try {
      await pool.query('SELECT 1');
      return true;
    } catch {
      return false;
    }
  },
};
