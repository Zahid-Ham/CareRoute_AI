import { useState } from 'react';
import { Sidebar } from '../features/dispatcher/Sidebar.jsx';
import { Header } from '../features/dispatcher/Header.jsx';

export function DispatcherLayout({ children, title, subtitle }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-dvh flex bg-[var(--color-bg)] text-[var(--color-text)]">
      <Sidebar mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />
      <div className="flex flex-1 flex-col min-w-0">
        <Header onOpenMobileNav={() => setMobileNavOpen(true)} title={title} subtitle={subtitle} />
        <main className="flex-1 p-4 sm:p-5 lg:p-6 space-y-5">{children}</main>
      </div>
    </div>
  );
}
