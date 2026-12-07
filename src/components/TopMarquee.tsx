import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const TopMarquee: React.FC = () => {
  const { lang } = useLanguage();

  const content = (
    <span className="ticker-segment">
      {lang === 'pt' ? (
        <>
          83% Menos Carga (18s → 3s) <strong>✦</strong> TypeScript · Node.js · React · Python · Go <strong>✦</strong> MCP & AI Agents <strong>✦</strong> 99,9% Uptime · 100+ Máquinas CNC <strong>✦</strong> CI/CD Zero-Downtime <strong>✦</strong> 15+ Anos em Tecnologia <strong>✦</strong>
        </>
      ) : (
        <>
          83% Faster Load (18s → 3s) <strong>✦</strong> TypeScript · Node.js · React · Python · Go <strong>✦</strong> MCP & AI Agents <strong>✦</strong> 99.9% Uptime · 100+ CNC Machines <strong>✦</strong> Zero-Downtime CI/CD <strong>✦</strong> 15+ Years in Tech <strong>✦</strong>
        </>
      )}
    </span>
  );

  return (
    <div className="ticker top-ticker" aria-label="Destaques">
      <div className="ticker-track">
        {content}
        {content}
        {content}
        {content}
      </div>
    </div>
  );
};
