import { cn } from '../../lib/cn';
import { CardHeader } from './Card';

export default function Section({ title, description, action, children, className = '' }) {
  return (
    <section className={cn('ui-card ui-card-padded', className)}>
      {(title || action) && (
        <CardHeader title={title} description={description} action={action} />
      )}
      {children}
    </section>
  );
}
