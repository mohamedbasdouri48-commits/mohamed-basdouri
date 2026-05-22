import AppShell from './AppShell';

/** @deprecated Use AppShell directly */
export default function DashboardLayout({ children, fullWidth, hideMobileNav }) {
  return (
    <AppShell fullWidth={fullWidth} hideMobileNav={hideMobileNav}>
      {children}
    </AppShell>
  );
}
