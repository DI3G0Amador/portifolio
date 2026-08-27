import React from 'react';
import { Briefcase, GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { soundFx } from '../utils/audio';

export const ResumeSection: React.FC = () => {
  const experiences = [
    {
      role: 'Engenheiro & Arquiteto de Software Full Stack',
      company: 'Indústrias Romi S.A. (Squad Especializada)',
      period: 'Atuação Atual',
      description:
        'Liderança técnica na modernização e arquitetura de sistemas críticos de monitoramento industrial e relatórios analíticos.',
      achievements: [
        'Migração arquitetural de comunicação Socket.io para protocolo MQTT para dados de alta vazão.',
        'Reengenharia de queries e banco de dados com redução de 80% no tempo de resposta (15s para 3s).',
        'Desenvolvimento de aplicações web responsivas e PWAs com capacidade de operação offline em chão de fábrica.',
        'Mentoria técnica de novos desenvolvedores, revisões de código e padronização de boas práticas.',
      ],
      stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'MQTT', 'WebSockets', 'React', 'Docker', 'Linux'],
    },
    {
      role: 'Desenvolvedor Full Stack & Soluções Web',
      company: 'Projetos de Arquitetura & SaaS',
      period: 'Experiência Contínua',
      description:
        'Desenvolvimento de plataformas web escaláveis com isolamento de dados por cliente (Multi-Tenant) e integrações de IA.',
      achievements: [
        'Implementação de segurança e isolamento com Supabase Row-Level Security (RLS).',
        'Integração de APIs de Inteligência Artificial (OpenAI / Gemini) para automação operacional.',
        'Arquitetura de APIs RESTful resilientes com pipelines de testes e CI/CD.',
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Python'],
    },
  ];

  const education = [
    {
      degree: 'Pós-Graduação em Arquitetura de Software',
      institution: 'FACUMINAS',
      status: 'Em andamento',
      focus: 'Microsserviços, Design Patterns, Escalabilidade, Cloud Computing e Segurança de Sistemas.',
    },
    {
      degree: 'Graduação em Tecnologia',
      institution: 'Fatec Americana',
      status: 'Concluído',
      focus: 'Engenharia de Software, Algoritmos, Estrutura de Dados e Redes de Computadores.',
    },
  ];

  return (
    <section id="curriculo" className="section bg-[#14151e]">
      <div className="section-grid mb-12">
        <div>
          <span className="section-label">CURRÍCULO & CARREIRA</span>
          <h2 className="section-heading mt-2">
            Trajetória & <em>Formação Técnica</em>
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 self-end">
          <a
            href="https://www.linkedin.com/in/diego-amador-2305/"
            target="_blank"
            rel="noopener noreferrer"
            className="header-contact no-underline font-bold flex items-center gap-2"
            onClick={() => soundFx.playExecute()}
          >
            <LinkedinIcon size={15} />
            <span>LINKEDIN COMPLETO ↗</span>
          </a>
        </div>
      </div>

      {/* Experience & Education Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Experience Column (Left 7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-3 border-b border-[#363847] pb-3">
            <Briefcase className="text-[#8be9fd]" size={20} />
            <h3 className="text-xl font-bold font-mono text-[#f8f8f2]">Experiência Profissional</h3>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-[#1f202b] border border-[#363847] hover:border-[#8be9fd]/50 transition-all space-y-4 font-mono text-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-[#f8f8f2]">{exp.role}</h4>
                    <span className="text-[#8be9fd] text-xs font-semibold">{exp.company}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#14151e] text-[#50fa7b] border border-[#363847] font-mono">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm font-sans text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-[#363847]">
                  <span className="text-[#6272a4] uppercase font-bold text-[11px] block">
                    Principais Conquistas & Impacto:
                  </span>
                  {exp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2 text-slate-300 font-sans text-xs">
                      <CheckCircle2 size={14} className="text-[#50fa7b] shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3">
                  {exp.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-[#14151e] text-[#8be9fd] border border-[#363847] text-[10px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Info Column (Right 5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="flex items-center gap-3 border-b border-[#363847] pb-3">
            <GraduationCap className="text-[#ffb86c]" size={20} />
            <h3 className="text-xl font-bold font-mono text-[#f8f8f2]">Formação Acadêmica</h3>
          </div>

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-5 rounded-lg bg-[#1f202b] border border-[#363847] space-y-2 font-mono text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#ffb86c] font-bold text-sm block">{edu.degree}</span>
                  <span className="text-[10px] text-[#50fa7b] px-2 py-0.5 rounded bg-[#14151e] border border-[#363847]">
                    {edu.status}
                  </span>
                </div>
                <span className="text-[#f8f8f2] font-semibold block">{edu.institution}</span>
                <p className="text-slate-400 font-sans text-xs pt-1 leading-relaxed">
                  {edu.focus}
                </p>
              </div>
            ))}

            {/* Quick Stats / Summary Card */}
            <div className="p-6 rounded-lg bg-[#171822] border border-[#363847] space-y-3 font-mono text-xs mt-6">
              <div className="flex items-center gap-2 text-[#50fa7b] font-bold text-sm">
                <Award size={18} />
                <span>Resumo para Recrutadores & Líderes</span>
              </div>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                Profissional com perfil híbrido de liderança e execução prática. Conectando engenharia de software de ponta, infraestrutura moderna e resolução de gargalos em sistemas críticos.
              </p>
              <div className="pt-2">
                <a
                  href="mailto:diego.amador@outlook.com?subject=Oportunidade%20-%20Diego%20Amador"
                  className="header-contact inline-flex items-center gap-2 font-bold no-underline text-xs"
                  onClick={() => soundFx.playExecute()}
                >
                  <span>ENTRAR EM CONTATO DIRETO ➔</span>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
