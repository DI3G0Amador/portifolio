import { useState, useEffect } from 'react';
import { createRootRoute, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Header } from '../components/Header';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setTerminalOpen(true);
    window.addEventListener('open-terminal', handleOpen);
    return () => window.removeEventListener('open-terminal', handleOpen);
  }, []);

  useEffect(() => {
    const selector = 'h1, h2, h3, p, .eyebrow, .section-label, .stat-label, .service-num, .project-meta, .project-title, .contact-mail, .microcopy';
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
    elements.forEach((element) => element.classList.add('type-reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-typing');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      
      {/* Header Navigation Bar */}
      <Header onToggleTerminal={() => setTerminalOpen(true)} />

      {/* Main Routed Page Content */}
      <main className="relative z-10">
        <Outlet />
      </main>

      {/* Global Interactive Terminal Modal */}
      <InteractiveTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Footer */}
      <footer className="site-footer"><span>© {new Date().getFullYear()} Diego Amador</span><a href="https://www.linkedin.com/in/diego-amador-2305/" target="_blank" rel="noreferrer">LinkedIn ↗</a><span>Arquitetura para o próximo estágio</span></footer>

      {/* DevTools */}
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </div>
  );
}
