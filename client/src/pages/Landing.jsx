import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Trophy, Video, BookOpen, Zap, Star, Award, Sparkles } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Button from '../components/ui/Button';
import CourseCard from '../components/courses/CourseCard';
import MeshBackground from '../components/effects/MeshBackground';
import HeroVisual from '../components/landing/HeroVisual';
import { coursesAPI, leaderboardAPI } from '../services/api';

const features = [
  { icon: Brain, title: 'NexusAI Tutor', desc: 'Instant, context-aware help on every lesson and quiz.', gradient: 'from-violet-500 to-purple-600' },
  { icon: Video, title: 'HD Courses', desc: 'Structured video paths with notes, progress, and resume.', gradient: 'from-indigo-500 to-blue-600' },
  { icon: Trophy, title: 'Gamification', desc: 'Earn XP, build streaks, and climb the leaderboard.', gradient: 'from-amber-500 to-orange-500' },
  { icon: Award, title: 'Certificates', desc: 'Verifiable credentials when you complete a course.', gradient: 'from-emerald-500 to-teal-600' },
];

export default function Landing() {
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    coursesAPI.list({ limit: 6 }).then((r) => setCourses(r.data)).catch(() => {});
    leaderboardAPI.stats().then((r) => setStats(r.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen app-bg overflow-x-hidden">
      <MeshBackground />
      <div className="relative-z">
        <Navbar />

        {/* Hero */}
        <section className="pt-[calc(var(--navbar-height)+2rem)] pb-16 lg:pb-24 lg:pt-[calc(var(--navbar-height)+4rem)]">
          <div className="page-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[var(--border)] mb-6"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 gradient-bg" />
                  </span>
                  <span className="text-sm font-medium text-[var(--text-secondary)]">AI learning platform · 2026</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-display text-[var(--text)]"
                >
                  Learn beautifully.
                  <br />
                  <span className="gradient-text">Think faster.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-body mt-6 text-lg max-w-lg"
                >
                  Premium courses, an AI tutor on every page, and a dashboard designed to keep you in flow.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap gap-3 mt-8"
                >
                  <Link to="/register"><Button size="lg">Start free <ArrowRight className="w-4 h-4" /></Button></Link>
                  <Link to="/courses"><Button variant="secondary" size="lg">Explore courses</Button></Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="flex flex-wrap gap-10 mt-12 pt-8 border-t border-[var(--border)]"
                >
                  {[
                    { v: stats.total_users || '12K+', l: 'Active learners' },
                    { v: stats.total_courses || '120+', l: 'Courses' },
                    { v: '4.9', l: 'Rating', star: true },
                  ].map(({ v, l, star }, i) => (
                    <motion.div key={l} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.08 }}>
                      <p className="font-display text-2xl font-bold text-[var(--text)] flex items-center gap-1">
                        {v} {star && <Star className="w-5 h-5 text-amber-400 fill-amber-400" />}
                      </p>
                      <p className="text-caption mt-0.5">{l}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <HeroVisual />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 lg:py-28 relative">
          <div className="page-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-14"
            >
              <p className="text-overline mb-3">Platform</p>
              <h2 className="text-h1 text-2xl sm:text-3xl text-[var(--text)]">Everything in one elegant workspace</h2>
              <p className="text-body mt-3 text-base">Designed for focus — not clutter.</p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {features.map(({ icon: Icon, title, desc, gradient }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="ui-card-glass ui-card-padded card-hover group"
                >
                  <div className={`w-12 h-12 rounded-[var(--radius-lg)] bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 shadow-md group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-h2 text-[var(--text)]">{title}</h3>
                  <p className="text-body mt-2">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses */}
        <section className="py-20 border-t border-[var(--border)]">
          <div className="page-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-overline mb-2">Catalog</p>
                <h2 className="text-h1 text-2xl sm:text-3xl">Trending courses</h2>
              </div>
              <Link to="/courses" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:gap-2.5 transition-all">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.length > 0 ? courses.map((c, i) => (
                <CourseCard key={c.id} course={c} index={i} />
              )) : (
                <div className="col-span-full flex justify-center py-16">
                  <div className="w-10 h-10 rounded-full border-2 border-[var(--primary)] border-t-transparent animate-spin" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-28">
          <div className="page-container">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[var(--radius-2xl)] gradient-bg p-px"
            >
              <div className="relative rounded-[calc(var(--radius-2xl)-1px)] bg-[var(--surface-solid)] dark:bg-[var(--bg-subtle)] px-8 py-14 sm:py-16 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] gradient-bg blur-3xl opacity-40" />
                </div>
                <div className="relative">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Zap className="w-8 h-8 text-white" />
                  </motion.div>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text)]">Your next skill starts here</h2>
                  <p className="text-body mt-4 max-w-md mx-auto text-base">Join thousands of learners. Free to start — upgrade when you are ready.</p>
                  <Link to="/register" className="inline-block mt-8">
                    <Button size="lg" className="!shadow-xl">Create free account <Sparkles className="w-4 h-4" /></Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <footer className="border-t border-[var(--border)] py-12 glass">
          <div className="page-container flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-[var(--radius-lg)] gradient-bg flex items-center justify-center shadow-md">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg">NexusLearn</span>
            </div>
            <div className="flex gap-8 text-sm text-[var(--text-muted)]">
              <Link to="/courses" className="hover:text-[var(--primary)] transition-colors">Courses</Link>
              <Link to="/leaderboard" className="hover:text-[var(--primary)] transition-colors">Leaderboard</Link>
              <Link to="/login" className="hover:text-[var(--primary)] transition-colors">Sign in</Link>
            </div>
            <p className="text-caption">© 2026 NexusLearn</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
