import React from 'react';
import { soundFx } from '../utils/audio';

export const MetricsSection: React.FC = () => {
  const metrics = [
    {
      value: '80%',
      label: 'Redução de Latência',
      sub: 'De 15s para 3s em consultas e relatórios críticos',
      color: '#50fa7b',
    },
    {
      value: '100+',
      label: 'Máquinas em Tempo Real',
      sub: 'Monitoramento contínuo via broker MQTT na ROMI',
      color: '#8be9fd',
    },
    {
      value: '99.9%',
      label: 'Disponibilidade / Uptime',
      sub: 'Sustentado em ambientes industriais de manufatura',
      color: '#ffb86c',
    },
    {
      value: '10+ Anos',
      label: 'Trajetória em Tecnologia',
      sub: 'Infraestrutura, Suporte N2, Implantação e Engenharia Full Stack',
      color: '#bd93f9',
    },
  ];

  return (
    <section className="section bg-[#13141c] pt-12 pb-16">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-8">
          <span className="section-label">02 / IMPACTO REAL</span>
          <h2 className="section-heading mt-1">
            Entregue, <em>medido.</em>
          </h2>
          <p className="text-slate-400 text-sm font-sans mt-2 max-w-xl">
            Resultados quantificados em ambientes corporativos e industriais de missão crítica.
          </p>
        </div>

        {/* 4 Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              onMouseEnter={() => soundFx.playHover()}
              className="p-5 rounded-2xl bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] hover:border-[#8be9fd]/40 transition-all duration-200 flex flex-col justify-between space-y-4 group"
            >
              <div>
                <span
                  className="block text-3xl sm:text-4xl font-bold font-mono tracking-tight"
                  style={{ color: m.color }}
                >
                  {m.value}
                </span>
                <span className="block text-xs font-mono font-semibold text-[#f8f8f2] mt-2 group-hover:text-[#8be9fd] transition-colors">
                  {m.label}
                </span>
              </div>

              <p className="text-xs text-[#8085a2] font-sans leading-relaxed pt-3 border-t border-[#2e303e]">
                {m.sub}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
