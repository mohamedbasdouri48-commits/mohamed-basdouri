import Navbar from './Navbar';

import { cn } from '../../lib/cn';

export default function PublicLayout({ children, className = '', bleed = false }) {
  return (
    <div className="min-h-screen app-bg">
      <Navbar />
      <main className="pt-[var(--navbar-height)]">
        <div className={cn(bleed ? 'w-full' : 'page', className)}>{children}</div>
      </main>
    </div>
  );
}
