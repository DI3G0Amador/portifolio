import React from 'react';

export const TopMarquee: React.FC = () => {
  const content = (
    <span className="ticker-segment">
      Otimização de Performance 80% <strong>✦</strong> TypeScript & Python <strong>✦</strong> Sistemas de IA <strong>✦</strong> Infraestrutura que Escala <strong>✦</strong> Romi Squad IoT <strong>✦</strong>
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
