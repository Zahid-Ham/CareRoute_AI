import { MotionConfig } from 'motion/react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ThemeProvider, useTheme } from '../hooks/useTheme.jsx';
import { ErrorBoundary } from '../components/feedback/ErrorBoundary.jsx';

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      theme={resolvedTheme}
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: 'var(--font-sans)',
        },
      }}
    />
  );
}

export function AppProviders({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ErrorBoundary>
          <BrowserRouter>
            {children}
            <ThemedToaster />
          </BrowserRouter>
        </ErrorBoundary>
      </ThemeProvider>
    </MotionConfig>
  );
}
