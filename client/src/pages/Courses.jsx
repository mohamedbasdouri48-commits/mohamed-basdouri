import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PublicLayout from '../components/layout/PublicLayout';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import CourseCard from '../components/courses/CourseCard';
import EmptyState from '../components/ui/EmptyState';
import Chip from '../components/ui/Chip';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import { BookOpen } from 'lucide-react';
import { coursesAPI, categoriesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { getHomeForRole } from '../lib/navigation';

export default function Courses() {
  const { isAuthenticated, user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ category: '', level: '', search: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoriesAPI.list().then((r) => setCategories(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    coursesAPI.list(filters)
      .then((r) => setCourses(r.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, [filters]);

  const Layout = isAuthenticated ? AppShell : PublicLayout;
  const hasFilters = filters.category || filters.level || filters.search;
  const home = getHomeForRole(user?.role);

  const clearFilters = () => setFilters({ category: '', level: '', search: '' });

  return (
    <Layout>
      <PageContainer>
        <PageHeader
          title="Course catalog"
          description="Discover expert-led courses across development, data science, design, and more."
          breadcrumbs={
            isAuthenticated
              ? [{ label: 'Home', to: home }, { label: 'Courses' }]
              : [{ label: 'Home', to: '/' }, { label: 'Courses' }]
          }
        />

        <div className="ui-card ui-card-padded space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-subtle)] pointer-events-none" />
              <input
                placeholder="Search by title or topic..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full h-9 pl-9 pr-3 text-sm rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-muted)]"
              />
            </div>
            <div className="flex gap-2 sm:w-auto">
              <Select
                value={filters.level}
                onChange={(e) => setFilters({ ...filters, level: e.target.value })}
                className="flex-1 sm:min-w-[140px]"
              >
                <option value="">All levels</option>
                {['beginner', 'intermediate', 'advanced'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </Select>
              {hasFilters && (
                <Button variant="secondary" size="md" onClick={clearFilters} type="button">
                  <X className="w-4 h-4" /> Clear
                </Button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="w-4 h-4 text-[var(--text-subtle)] shrink-0" aria-hidden />
            <Chip active={!filters.category} onClick={() => setFilters({ ...filters, category: '' })}>All</Chip>
            {categories.map((cat) => (
              <Chip
                key={cat.slug}
                active={filters.category === cat.slug}
                onClick={() => setFilters({
                  ...filters,
                  category: filters.category === cat.slug ? '' : cat.slug,
                })}
              >
                {cat.name}
              </Chip>
            ))}
          </div>
        </div>

        <div>
          <p className="text-caption mb-4">
            {loading ? 'Loading courses...' : `${courses.length} course${courses.length !== 1 ? 's' : ''} found`}
          </p>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="ui-card overflow-hidden">
                  <Skeleton className="aspect-[16/10] rounded-none" />
                  <div className="p-5 space-y-2">
                    <Skeleton className="h-3 w-1/3" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-3 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="ui-card">
              <EmptyState
                icon={BookOpen}
                title="No courses found"
                description="Try adjusting your filters or search term."
                actionLabel={hasFilters ? 'Clear filters' : undefined}
                actionTo={hasFilters ? undefined : '/courses'}
              />
              {hasFilters && (
                <div className="text-center pb-6 -mt-8">
                  <Button variant="ghost" size="sm" onClick={clearFilters}>Clear all filters</Button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
            </div>
          )}
        </div>
      </PageContainer>
    </Layout>
  );
}
