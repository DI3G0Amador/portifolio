import React from 'react';
import { Cpu, Server, Layout, Cloud, CheckCircle } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: { name: string; level: number; highlight?: string }[];
}

export const SkillsMatrix: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: 'Arquitetura & Bancos de Dados',
      icon: <Cpu size={20} className="text-[#8be9fd]" />,
      color: '#8be9fd',
      skills: [
        { name: 'Arquitetura de Software & Multi-Tenant', level: 95, highlight: 'Pós-Graduando' },
        { name: 'PostgreSQL & Supabase (RLS & Auth)', level: 94, highlight: 'Isolamento de Dados' },
        { name: 'APIs RESTful de Alta Performance', level: 96, highlight: 'Design Seguro' },
        { name: 'Otimização de Performance (15s ➔ 3s)', level: 98, highlight: 'Reengenharia' },
      ],
    },
    {
      title: 'IoT & Tempo Real (Industrial)',
      icon: <Server size={20} className="text-[#50fa7b]" />,
      color: '#50fa7b',
      skills: [
        { name: 'Protocolo MQTT & Alta Vazão', level: 95, highlight: 'Migração Socket.io' },
        { name: 'WebSockets & Coleta Industrial', level: 92, highlight: 'Romi Squad' },
        { name: 'Monitoramento Crítico de Máquinas', level: 94, highlight: 'Tempo Real' },
        { name: 'Relatórios Industriais & PWAs', level: 90, highlight: 'Offline-First' },
      ],
    },
    {
      title: 'Linguagens & Ecossistema Web',
      icon: <Layout size={20} className="text-[#ffb86c]" />,
      color: '#ffb86c',
      skills: [
        { name: 'TypeScript & JavaScript', level: 96, highlight: 'Rigidez de Tipos' },
        { name: 'Node.js & Python', level: 92, highlight: 'Backend & Automação' },
        { name: 'React & Next.js', level: 94, highlight: 'PWAs & Frontend' },
        { name: 'Tailwind CSS & UI/UX', level: 90, highlight: 'Design System' },
      ],
    },
    {
      title: 'DevOps, IA & Ferramentas',
      icon: <Cloud size={20} className="text-[#8be9fd]" />,
      color: '#8be9fd',
      skills: [
        { name: 'Integração de IA (OpenAI & Gemini APIs)', level: 92, highlight: 'Prompt Engineering' },
        { name: 'Linux, Docker & Git/GitHub', level: 94, highlight: 'Ambientes Container' },
        { name: 'Automação Operacional (Power Apps)', level: 88, highlight: 'Fluxos Internos' },
        { name: 'Mentoria Técnica & Code Review', level: 92, highlight: 'Boas Práticas' },
      ],
    },
  ];

  return (
    <section className="section bg-[#171822]">
      <div className="section-grid mb-12">
        <span className="section-label">04 / MATRIZ TÉCNICA</span>
        <h2 className="section-heading">
          Competências & <em>Stack Técnica</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, idx) => (
          <div key={idx} className="p-8 rounded-lg bg-[#1f202b] border border-[#363847] space-y-6">
            
            <div className="flex items-center gap-3 border-b border-[#363847] pb-4">
              <div className="p-2.5 rounded bg-[#14151e] border border-[#363847]">
                {cat.icon}
              </div>
              <h3 className="text-lg font-bold font-mono text-[#f8f8f2]">
                {cat.title}
              </h3>
            </div>

            <div className="space-y-4">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-mono text-[#f8f8f2] font-medium flex items-center gap-2">
                      <CheckCircle size={14} style={{ color: cat.color }} />
                      {skill.name}
                    </span>
                    {skill.highlight && (
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#14151e] text-[#6272a4] border border-[#363847]">
                        {skill.highlight}
                      </span>
                    )}
                  </div>

                  <div className="h-2 w-full bg-[#14151e] rounded overflow-hidden border border-[#363847]">
                    <div
                      className="h-full rounded transition-all duration-1000"
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: cat.color,
                        boxShadow: `0 0 12px ${cat.color}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
