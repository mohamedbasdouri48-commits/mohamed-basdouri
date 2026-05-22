import { useEffect, useState } from 'react';
import { StickyNote, Trash2 } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import PageContainer from '../components/layout/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { notesAPI } from '../services/api';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    notesAPI.list().then((r) => setNotes(r.data)).catch(() => {});
  }, []);

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await notesAPI.delete(id);
      setNotes((n) => n.filter((note) => note.id !== id));
    } catch { /* ignore */ } finally {
      setDeleting(null);
    }
  };

  return (
    <AppShell>
      <PageContainer>
        <PageHeader
          title="My notes"
          description="All your lesson notes in one organized place."
          breadcrumbs={[{ label: 'Learn', to: '/notes' }, { label: 'Notes' }]}
        />

        {notes.length === 0 ? (
          <div className="ui-card">
            <EmptyState
              icon={StickyNote}
              title="No notes yet"
              description="Take notes while watching lessons — they'll appear here automatically."
              actionLabel="Browse courses"
              actionTo="/courses"
            />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {notes.map((note) => (
              <article key={note.id} className="ui-card ui-card-padded flex flex-col card-hover">
                <div className="flex justify-between items-start gap-2 mb-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{note.course_title}</p>
                    {note.lesson_title && (
                      <p className="text-caption truncate">{note.lesson_title}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(note.id)}
                    disabled={deleting === note.id}
                    className="p-1.5 rounded-[var(--radius)] text-[var(--text-muted)] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0 cursor-pointer disabled:opacity-50"
                    aria-label="Delete note"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-body flex-1">{note.content}</p>
                <p className="text-caption mt-4 pt-3 border-t border-[var(--border)]">
                  {new Date(note.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                </p>
              </article>
            ))}
          </div>
        )}
      </PageContainer>
    </AppShell>
  );
}
