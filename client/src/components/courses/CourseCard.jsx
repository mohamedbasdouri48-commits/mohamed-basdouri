import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Users, ArrowUpRight } from 'lucide-react';

export default function CourseCard({ course, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-24px' }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Link to={`/courses/${course.slug}`} className="block group h-full cursor-pointer">
        <div className="relative flex flex-col h-full ui-card-glass !p-0 overflow-hidden transition-all duration-300 hover:shadow-lg group-hover:border-[var(--border-strong)]">
          <div className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full gradient-bg flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all shadow-md">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </div>

          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={course.thumbnail_url}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            <span className="absolute top-3 left-3 text-overline !text-white/90 px-2.5 py-1 rounded-full glass !bg-black/30 !border-white/20 capitalize backdrop-blur-md">
              {course.level}
            </span>
          </div>

          <div className="p-5 flex flex-col flex-1 gap-2 bg-[var(--surface-solid)]">
            {course.category_name && <span className="text-overline">{course.category_name}</span>}
            <h3 className="font-display font-bold text-base leading-snug line-clamp-2 group-hover:text-[var(--primary)] transition-colors">
              {course.title}
            </h3>
            <p className="text-caption">{course.instructor_name}</p>
            <div className="flex items-center justify-between pt-3 mt-auto border-t border-[var(--border)]">
              <div className="flex items-center gap-3 text-caption">
                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />{course.rating}</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{Number(course.enrollment_count).toLocaleString()}</span>
              </div>
              <span className="font-display font-bold text-[var(--primary)]">${course.price}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
