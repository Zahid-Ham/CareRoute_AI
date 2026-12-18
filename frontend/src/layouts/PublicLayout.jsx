import { Navbar } from '../features/landing/Navbar.jsx';
import { Footer } from '../features/landing/Footer.jsx';

export function PublicLayout({ children }) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
