import React from 'react';
import { GraduationCap, Globe2, BookOpen } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const EducationSection: React.FC = () => {
  const { t, lang } = useLanguage();

  const education = [
    {
      degree: t('Pós-graduação Lato Sensu — Especialização em Arquitetura de Software', 'Postgraduate Specialization in Software Architecture'),
      institution: 'Instituto Faculeste',
      period: t('Ago 2026 – Atual', 'Aug 2026 – Present'),
      desc: lang === 'pt'
        ? 'Foco em microsserviços, padrões de arquitetura, escalabilidade, sistemas distribuídos e segurança corporativa.'
        : 'Focus on microservices, architecture patterns, scalability, distributed systems, and enterprise security.',
    },
    {
      degree: t('Tecnólogo em Tecnologia da Informação', 'Bachelor of Technology in Information Technology'),
      institution: 'FATEC Americana "Ministro Ralph Biasi"',
      period: '2012 – 2016',
      desc: lang === 'pt'
        ? 'Base sólida em engenharia de software, redes de computadores, estruturas de dados, banco de dados e algoritmos.'
        : 'Solid foundation in software engineering, computer networks, data structures, databases, and algorithms.',
    },
    {
      degree: t('Técnico em Informática', 'Technical Degree in Computer Science'),
      institution: 'ETEC Polivalente de Americana',
      period: '2010 – 2011',
      desc: lang === 'pt'
        ? 'Fundamentos de programação, arquitetura de computadores e infraestrutura.'
        : 'Fundamentals of programming, computer architecture, and hardware infrastructure.',
    },
  ];

  const languages = [
    {
      name: t('Português', 'Portuguese'),
      level: t('Nativo', 'Native'),
      desc: t('Comunicação fluente nativa.', 'Native proficiency.'),
    },
    {
      name: t('Inglês', 'English'),
      level: t('Intermediário', 'Intermediate'),
      desc: t(
        'Comunicação técnica e escrita.',
        'Technical & written communication.'
      ),
    },
  ];

  return (
    <section className="section bg-[#13141c] scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 pb-6 border-b border-[#2e303e]">
          <span className="section-label">{t('05 / FORMAÇÃO & IDIOMAS', '05 / EDUCATION & LANGUAGES')}</span>
          <h2 className="section-heading mt-1">
            {t('Educação & ', 'Education & ')}
            <em>{t('Comunicação', 'Communication')}</em>
          </h2>
          <p className="text-slate-400 text-sm font-sans mt-2 max-w-xl">
            {t(
              'Aprimoramento contínuo em engenharia de software e capacidade de colaboração técnica.',
              'Continuous advancement in software engineering and global technical collaboration.'
            )}
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Education List */}
          <div className="lg:col-span-8 space-y-4">
            {education.map((item, idx) => (
              <div
                key={idx}
                onMouseEnter={() => soundFx.playHover()}
                className="p-5 rounded-2xl bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] hover:border-[#8be9fd]/40 transition-all duration-200 space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={16} className="text-[#8be9fd] shrink-0" />
                    <h3 className="text-sm font-bold font-mono text-[#f8f8f2]">
                      {item.degree}
                    </h3>
                  </div>

                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#13141c] text-[#8085a2] border border-[#2e303e] self-start sm:self-auto">
                    {item.period}
                  </span>
                </div>

                <p className="text-xs font-mono text-[#8be9fd]">
                  {item.institution}
                </p>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Languages & Continuous Learning */}
          <div className="lg:col-span-4 space-y-4">
            
            <div className="p-5 rounded-2xl bg-[#1c1d28] border border-[#35384a] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#2e303e] pb-3">
                <Globe2 size={16} className="text-[#50fa7b]" />
                <h3 className="text-xs font-bold font-mono text-[#f8f8f2] uppercase tracking-wider">
                  {t('Idiomas', 'Languages')}
                </h3>
              </div>

              <div className="space-y-3">
                {languages.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-[#13141c] border border-[#2e303e] space-y-1">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-bold text-[#f8f8f2]">{item.name}</span>
                      <span className="text-[#50fa7b]">{item.level}</span>
                    </div>
                    <p className="text-[11px] text-[#8085a2] font-sans">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#1c1d28] border border-[#35384a] space-y-2 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#ffb86c]">
                <BookOpen size={15} />
                <span className="font-bold uppercase tracking-wider text-[11px]">{t('AI Enablement & Engenharia', 'AI Enablement & Engineering')}</span>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {t(
                  'Spec-Driven Development e Quality Gates com IA (+30% de velocidade de entrega), mentoria técnica de desenvolvedores e webinars corporativos de IA generativa.',
                  'Spec-Driven Development and AI Quality Gates (+30% delivery velocity), technical mentorship of developers, and corporate Generative AI webinars.'
                )}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
