import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Users, Play, CheckCircle, BookOpen } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import Spinner from '../components/ui/Spinner';
import { coursesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { fadeUp } from '../lib/motion';

export default function CourseDetail() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    coursesAPI.get(slug).then((r) => setCourse(r.data)).catch(() => {});
  }, [slug]);

  const handleEnroll = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    setEnrolling(true);
    try {
      await coursesAPI.enroll(course.id);
      setEnrolled(true);
    } catch { /* ignore */ } finally {
      setEnrolling(false);
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen app-bg flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <PublicLayout bleed>
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img src={course.thumbnail_url} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/60 to-transparent" />
      </div>

      <div className="page -mt-16 relative pb-16">
        <motion.div {...fadeUp}>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="primary" className="capitalize">{course.level}</Badge>
            {course.category_name && <Badge>{course.category_name}</Badge>}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h1 className="text-display text-2xl sm:text-3xl text-[var(--text)]">{course.title}</h1>
                <p className="text-body mt-4 text-base leading-relaxed">{course.description}</p>
              </div>

              <div className="flex flex-wrap gap-5 text-sm text-[var(--text-muted)]">
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {course.rating}</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {Number(course.enrollment_count).toLocaleString()} students</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {course.duration_hours}h</span>
                <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> {course.lessons?.length} lessons</span>
              </div>

              <Section title="Curriculum" description={`${course.lessons?.length} lessons`}>
                <div className="space-y-1">
                  {course.lessons?.map((lesson, i) => (
                    <div
                      key={lesson.id}
                      className="flex items-center gap-4 p-4 rounded-[var(--radius-lg)] border border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-hover)] transition-colors"
                    >
                      <span className="w-8 h-8 rounded-[var(--radius)] bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center text-xs font-semibold shrink-0">
                        {i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{lesson.title}</p>
                        <p className="text-caption mt-0.5">
                          {lesson.duration_minutes} min{lesson.is_preview && ' · Preview'}
                        </p>
                      </div>
                      {lesson.is_preview && <CheckCircle className="w-4 h-4 text-[var(--success)] shrink-0" />}
                    </div>
                  ))}
                </div>
              </Section>
            </div>

            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="ui-card ui-card-padded space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-[var(--border)]">
                  <Avatar src={course.instructor_avatar} name={course.instructor_name} />
                  <div>
                    <p className="text-caption">Instructor</p>
                    <p className="text-sm font-medium">{course.instructor_name}</p>
                  </div>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-semibold text-[var(--text)]">${course.price}</span>
                  <span className="text-caption">one-time</span>
                </div>

                {enrolled ? (
                  <Link to={`/learn/${course.slug}`} className="block">
                    <Button className="w-full" size="lg"><Play className="w-5 h-5" /> Continue learning</Button>
                  </Link>
                ) : (
                  <Button className="w-full" size="lg" onClick={handleEnroll} disabled={enrolling} type="button">
                    {enrolling ? 'Enrolling...' : 'Enroll now — Free'}
                  </Button>
                )}

                <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                  {['Lifetime access', 'Certificate on completion', 'AI tutor included', 'Mobile friendly'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[var(--success)] shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
