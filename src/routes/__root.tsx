import { useState, useEffect } from 'react';
import { createRootRoute, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Header } from '../components/Header';
import { InteractiveTerminal } from '../components/InteractiveTerminal';
import { MatrixBackground } from '../components/MatrixBackground';
import { FloatingTerminalButton } from '../components/FloatingTerminalButton';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';

export const Route = createRootRoute({
  component: RootWrapper,
});

function RootWrapper() {
  return (
    <LanguageProvider>
      <RootComponent />
    </LanguageProvider>
  );
}

function RootComponent() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleOpen = () => setTerminalOpen(true);
    window.addEventListener('open-terminal', handleOpen);
    return () => window.removeEventListener('open-terminal', handleOpen);
  }, []);

  return (
    <div className="site-shell">
      {/* Background with subtle code rain */}
      <MatrixBackground opacity={0.12} />

      {/* Header Navigation Bar */}
      <Header onToggleTerminal={() => setTerminalOpen(true)} />

      {/* Main Routed Page Content */}
      <main className="relative z-10">
        <Outlet />
      </main>

      {/* Floating Action Button (Chat-like bottom right) */}
      <FloatingTerminalButton
        isOpen={terminalOpen}
        onClick={() => setTerminalOpen(true)}
      />

      {/* Global Interactive Terminal Modal */}
      <InteractiveTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Footer */}
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Diego Amador</span>
        <a href="https://www.linkedin.com/in/diego-amador-2305/" target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <span>{t('Engenharia de software para o próximo estágio', 'Software engineering for the next stage')}</span>
      </footer>

      {/* DevTools */}
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </div>
  );
}
