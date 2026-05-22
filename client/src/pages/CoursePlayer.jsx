import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle, Circle, StickyNote, Brain, FileQuestion } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Spinner from '../components/ui/Spinner';
import Textarea from '../components/ui/Textarea';
import AIChatbot from '../components/ai/AIChatbot';
import { coursesAPI, progressAPI, notesAPI, aiAPI } from '../services/api';
import { cn } from '../lib/cn';

const TABS = [
  { id: 'notes', label: 'Notes', icon: StickyNote },
  { id: 'quiz', label: 'AI Quiz', icon: Brain },
];

export default function CoursePlayer() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [progress, setProgress] = useState({ lessons: [], progress_percent: 0 });
  const [noteText, setNoteText] = useState('');
  const [activeTab, setActiveTab] = useState('notes');
  const [quiz, setQuiz] = useState(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    coursesAPI.get(slug).then((r) => {
      setCourse(r.data);
      setCurrentLesson(r.data.lessons?.[0]);
      progressAPI.getCourse(r.data.id).then((p) => setProgress(p.data)).catch(() => {});
    }).catch(() => {});
  }, [slug]);

  const isCompleted = (lessonId) => progress.lessons?.some((l) => l.lesson_id === lessonId && l.completed);

  const markComplete = async () => {
    if (!currentLesson || !course) return;
    const { data } = await progressAPI.updateLesson({
      lesson_id: currentLesson.id,
      completed: true,
      watch_time_seconds: currentLesson.duration_minutes * 60,
    });
    setProgress((p) => ({ ...p, progress_percent: data.progress_percent }));
    progressAPI.getCourse(course.id).then((r) => setProgress(r.data));
    const idx = course.lessons.findIndex((l) => l.id === currentLesson.id);
    if (idx < course.lessons.length - 1) setCurrentLesson(course.lessons[idx + 1]);
  };

  const saveNote = async () => {
    if (!noteText.trim() || !course) return;
    await notesAPI.create({ course_id: course.id, lesson_id: currentLesson?.id, content: noteText });
    setNoteText('');
  };

  const generateQuiz = async () => {
    if (!course) return;
    setQuizLoading(true);
    try {
      const { data } = await aiAPI.generateQuiz({ course_id: course.id, topic: course.title, count: 5 });
      setQuiz(data);
      setSelectedAnswers({});
      setActiveTab('quiz');
    } catch { /* ignore */ } finally {
      setQuizLoading(false);
    }
  };

  if (!course) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[50vh]">
          <Spinner size="lg" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <PageContainer>
        <PageHeader
          title={course.title}
          description={currentLesson?.title}
          breadcrumbs={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Courses', to: '/courses' },
            { label: course.title },
          ]}
          badge={<Badge variant="primary">{progress.progress_percent}% complete</Badge>}
        />

        <div className="grid lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-6 min-w-0">
            <div className="ui-card !p-0 overflow-hidden">
              <div className="aspect-video bg-black">
                {currentLesson?.video_url ? (
                  <iframe src={currentLesson.video_url} className="w-full h-full" allowFullScreen title={currentLesson.title} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[var(--text-muted)]">Select a lesson</div>
                )}
              </div>
              <div className="p-5 border-t border-[var(--border)]">
                <h2 className="text-h2">{currentLesson?.title}</h2>
                <p className="text-body mt-1">{currentLesson?.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Button type="button" onClick={markComplete}><CheckCircle className="w-4 h-4" /> Mark complete</Button>
                  <Button type="button" variant="secondary" onClick={generateQuiz} disabled={quizLoading}>
                    <FileQuestion className="w-4 h-4" /> {quizLoading ? 'Generating...' : 'AI quiz'}
                  </Button>
                </div>
              </div>
            </div>

            <div className="ui-card !p-0 overflow-hidden">
              <div className="flex border-b border-[var(--border)]">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors cursor-pointer',
                      activeTab === id
                        ? 'text-[var(--primary)] border-b-2 border-[var(--primary)] bg-[var(--primary-muted)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)]'
                    )}
                  >
                    <Icon className="w-4 h-4" /> {label}
                  </button>
                ))}
              </div>
              <div className="p-5">
                {activeTab === 'notes' && (
                  <div className="space-y-3">
                    <Textarea
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Write a note for this lesson..."
                      minRows={4}
                      maxRows={8}
                    />
                    <Button size="sm" type="button" onClick={saveNote} disabled={!noteText.trim()}>Save note</Button>
                  </div>
                )}
                {activeTab === 'quiz' && (
                  quiz ? (
                    <div className="space-y-4">
                      <p className="text-h3 flex items-center gap-2 font-semibold"><Brain className="w-4 h-4 text-[var(--primary)]" />{quiz.title}</p>
                      {quiz.questions?.map((q, i) => (
                        <div key={i} className="p-4 rounded-[var(--radius-lg)] bg-[var(--bg-subtle)] border border-[var(--border)]">
                          <p className="text-sm font-semibold mb-3 text-[var(--text)]">{i + 1}. {q.question}</p>
                          <div className="grid gap-2">
                            {q.options?.map((opt, j) => {
                              const isSelected = selectedAnswers[i] === j;
                              const isAnswered = selectedAnswers[i] !== undefined;
                              const isCorrect = q.correct === j;

                              return (
                                <button
                                  key={j}
                                  type="button"
                                  disabled={isAnswered}
                                  onClick={() => setSelectedAnswers((prev) => ({ ...prev, [i]: j }))}
                                  className={cn(
                                    'text-left px-3.5 py-2.5 rounded-[var(--radius)] text-sm border transition-all cursor-pointer font-medium flex items-center justify-between',
                                    isAnswered
                                      ? isCorrect
                                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-semibold shadow-sm'
                                        : isSelected
                                          ? 'bg-red-500/10 border-red-500 text-red-600 dark:text-red-400 font-semibold shadow-sm'
                                          : 'opacity-50 border-[var(--border)] bg-transparent'
                                      : 'border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--primary-muted)] bg-[var(--surface-solid)] text-[var(--text-secondary)] hover:text-[var(--primary)]'
                                  )}
                                >
                                  <span>{opt}</span>
                                  {isAnswered && isCorrect && <span className="text-xs font-bold text-emerald-500 ml-2">Correct</span>}
                                  {isAnswered && isSelected && !isCorrect && <span className="text-xs font-bold text-red-500 ml-2">Incorrect</span>}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-body text-center py-6">Click &quot;AI quiz&quot; above to generate a personalized quiz.</p>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:sticky lg:top-[calc(var(--header-h)+1rem)] lg:self-start">
            <Section title="Your progress" className="!p-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-muted)]">Overall</span>
                  <span className="font-semibold text-[var(--primary)]">{progress.progress_percent}%</span>
                </div>
                <ProgressBar value={progress.progress_percent} showLabel />
                <p className="text-caption">
                  {progress.lessons?.filter((l) => l.completed).length || 0} of {course.lessons?.length} lessons done
                </p>
              </div>
            </Section>

            <Section title="Lessons" description={`${course.lessons?.length} modules`} className="!p-0">
              <div className="max-h-[min(420px,50vh)] overflow-y-auto divide-y divide-[var(--border)]">
                {course.lessons?.map((lesson, i) => (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setCurrentLesson(lesson)}
                    className={cn(
                      'w-full flex items-start gap-3 p-4 text-left transition-colors cursor-pointer',
                      currentLesson?.id === lesson.id ? 'bg-[var(--primary-muted)]' : 'hover:bg-[var(--surface-hover)]'
                    )}
                  >
                    <span className="w-6 h-6 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[10px] font-semibold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={cn('text-sm font-medium truncate', currentLesson?.id === lesson.id && 'text-[var(--primary)]')}>
                        {lesson.title}
                      </p>
                      <p className="text-caption mt-0.5">{lesson.duration_minutes} min</p>
                    </div>
                    {isCompleted(lesson.id)
                      ? <CheckCircle className="w-4 h-4 text-[var(--success)] shrink-0" />
                      : <Circle className="w-4 h-4 text-[var(--text-subtle)] shrink-0" />}
                  </button>
                ))}
              </div>
            </Section>
          </div>
        </div>
      </PageContainer>
      <AIChatbot courseId={course.id} courseTitle={course.title} />
    </AppShell>
  );
}
