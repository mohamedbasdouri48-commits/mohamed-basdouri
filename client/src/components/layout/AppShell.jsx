import AppHeader from './AppHeader';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import MeshBackground from '../effects/MeshBackground';
import { cn } from '../../lib/cn';

export default function AppShell({ children, fullWidth = false, hideMobileNav = false }) {
  return (
    <div className="app-shell">
      <MeshBackground />
      <AppHeader />
      <Sidebar />
      <main className={cn('shell-main', fullWidth && '!pb-0')}>
        <div className={cn(
          fullWidth ? 'flex flex-col min-h-[calc(100vh-var(--header-h))] relative z-[1]' : 'page relative z-[1]'
        )}>
          {children}
        </div>
      </main>
      {!hideMobileNav && <MobileNav />}
    </div>
  );
}
