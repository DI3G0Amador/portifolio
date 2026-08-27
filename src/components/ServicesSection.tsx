import React from 'react';
import { ArrowUpRight, Compass, Hammer, Gauge, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const ServicesSection: React.FC = () => {
  const { t } = useLanguage();

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    soundFx.playExecute();
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  const solutions = [
    {
      num: '01',
      badge: t('Para sua equipe construir', 'For your team to build'),
      title: t('Blueprint Arquitetural & Documentação Executiva', 'Architectural Blueprint & Executive Documentation'),
      desc: t(
        'Você já possui uma equipe de desenvolvimento, mas precisa de direção técnica sênior para estruturar a base com solidez e segurança.',
        'You already have a development team, but need senior technical direction to establish a robust and secure architectural foundation.'
      ),
      points: [
        t('Desenho de arquitetura de microsserviços, APIs e modelagem de dados.', 'Microservices architecture design, APIs, and data modeling.'),
        t('Documentação técnica detalhada, diagramas e especificações (Spec-Driven).', 'Comprehensive technical documentation, topology diagrams, and specs.'),
        t('Controle de acessos, segurança de ponta a ponta e esteiras de CI/CD.', 'Access control (RLS/Auth), end-to-end security, and CI/CD pipelines.'),
      ],
      icon: Compass,
      color: '#8be9fd',
    },
    {
      num: '02',
      badge: t('Construção ponta a ponta', 'End-to-end delivery'),
      title: t('Desenvolvimento Completo da Aplicação', 'Full Application Development'),
      desc: t(
        'Você tem a ideia ou o desafio de negócio e quer um engenheiro experiente para transformá-la em software real pronto para produção.',
        'You have the vision or business challenge and need an experienced engineer to turn it into real, production-ready software.'
      ),
      points: [
        t('Desenvolvimento Full Stack moderno com TypeScript, Node.js, React 19 e Python.', 'Modern Full Stack engineering with TypeScript, Node.js, React 19, and Python.'),
        t('Comunicação em tempo real (MQTT / WebSockets), telemetria IoT ou integrações de IA.', 'Real-time telemetry (MQTT / WebSockets), IoT pipelines, or AI integrations.'),
        t('Deploy conteinerizado com Docker, testes automatizados e monitoramento de uptime.', 'Containerized Docker deployments, automated tests, and uptime monitoring.'),
      ],
      icon: Hammer,
      color: '#50fa7b',
    },
    {
      num: '03',
      badge: t('Escalabilidade & Otimização', 'Scalability & Optimization'),
      title: t('Diagnóstico Técnico & Reengenharia de Performance', 'Technical Diagnostics & Performance Re-engineering'),
      desc: t(
        'Seu sistema já existe, mas sofre com lentidão, falhas sob carga ou você não sabe como escalá-lo com segurança para mais usuários.',
        'Your system is live, but suffers from latency, crashes under load, or lacks a clear path to scale securely for more users.'
      ),
      points: [
        t('Auditoria e reengenharia de consultas de banco (histórico de 80% de redução na latência).', 'Database query re-engineering (proven 80% reduction in query latency).'),
        t('Eliminação de gargalos críticos de infraestrutura e resolução de débitos técnicos.', 'Elimination of critical infrastructure bottlenecks and tech debt.'),
        t('Refatoração para arquitetura resiliente com testes e alta disponibilidade.', 'Refactoring for resilient architecture with automated testing and high availability.'),
      ],
      icon: Gauge,
      color: '#ffb86c',
    },
  ];

  return (
    <section id="servicos" className="section bg-[#13141c] scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 pb-6 border-b border-[#2e303e]">
          <span className="section-label">{t('01 / DA IDEIA À PRODUÇÃO', '01 / FROM IDEA TO PRODUCTION')}</span>
          <h2 className="section-heading mt-1">
            {t('Da visão técnica ao ', 'From technical vision to a ')}
            <em>{t('sistema real, seguro e escalável.', 'real, secure and scalable system.')}</em>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-sans mt-3 max-w-3xl leading-relaxed">
            {t(
              'Criou um projeto ou protótipo e não sabe como escalá-lo ou publicá-lo com segurança? Tem uma ideia inovadora e precisa transformá-la em uma aplicação real com controle de acessos, proteção de dados e alta performance?',
              'Built a project or prototype and not sure how to scale or deploy it securely? Have an innovative idea and need to transform it into a real application with access control, data protection, and high performance?'
            )}
          </p>
          <p className="text-slate-400 text-xs sm:text-sm font-sans mt-2 max-w-3xl leading-relaxed">
            {t(
              'Sou especialista em desenhar arquiteturas robustas e tirar sistemas do papel. Posso fornecer toda a documentação e blueprints para sua equipe construir — ou eu mesmo posso construir a solução completa para você.',
              'I specialize in designing robust architectures and bringing systems to life. I can provide the complete technical documentation and blueprints for your team to build — or I can engineer the entire solution for you.'
            )}
          </p>
        </div>

        {/* 3 Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {solutions.map((s) => {
            const IconComponent = s.icon;
            return (
              <div
                key={s.num}
                onMouseEnter={() => soundFx.playHover()}
                className="p-6 rounded-2xl bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] hover:border-[#8be9fd]/50 transition-all duration-300 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md bg-[#13141c] text-[#8be9fd] border border-[#35384a]">
                      {s.badge}
                    </span>
                    <IconComponent size={20} style={{ color: s.color }} className="group-hover:scale-110 transition-transform" />
                  </div>

                  <h3 className="text-base font-bold font-mono text-[#f8f8f2] leading-snug group-hover:text-[#8be9fd] transition-colors">
                    {s.title}
                  </h3>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#2e303e]/70 text-xs font-sans text-slate-300">
                  {s.points.map((p, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2">
                      <CheckCircle2 size={13} style={{ color: s.color }} className="mt-0.5 shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="p-6 rounded-2xl bg-[#1c1d28] border border-[#35384a] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#13141c] border border-[#35384a] text-[#50fa7b]">
              <Sparkles size={16} />
            </div>
            <div>
              <p className="font-bold text-[#f8f8f2]">{t('Pronto para tirar sua aplicação do papel com padrão de engenharia?', 'Ready to bring your application to life with engineering standards?')}</p>
              <p className="text-[#8085a2] font-sans text-[11px] mt-0.5">{t('Entre em contato, vamos analisar sua demanda técnica e estruturar o projeto ideal.', 'Get in touch, let\'s analyze your technical requirements and structure the ideal project.')}</p>
            </div>
          </div>

          <a
            href="#contato"
            onClick={handleScrollToContact}
            onMouseEnter={() => soundFx.playHover()}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-transparent hover:bg-[#8be9fd] text-[#8be9fd] hover:text-[#13141c] border border-[#8be9fd] font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(139,233,253,0.15)] hover:shadow-[0_0_25px_rgba(139,233,253,0.45)] cursor-pointer no-underline shrink-0"
          >
            <span>{t('SOLICITAR ORÇAMENTO', 'REQUEST A QUOTE')}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

      </div>
    </section>
  );
};
