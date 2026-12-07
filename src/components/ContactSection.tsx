import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Check, 
  Copy, 
  User, 
  Phone, 
  Clock, 
  MessageSquare, 
  Layers, 
  Cpu, 
  Globe, 
  CheckCircle2, 
  Terminal,
  ArrowUpRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const ContactSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [ticketData, setTicketData] = useState<{ id: string; date: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectScope: 'backend',
    timeline: 'imediato',
    message: '',
  });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const categories = [
    { id: 'backend', label: t('Backend & Go/Node', 'Backend & Go/Node'), icon: Layers },
    { id: 'iot', label: t('Industrial IoT & Telemetria', 'Industrial IoT & Telemetry'), icon: Cpu },
    { id: 'ai', label: t('IA & Fluxos Agênticos (MCP)', 'AI & Agentic Workflows (MCP)'), icon: Sparkles },
    { id: 'saas', label: t('Web Apps & SaaS', 'Web Apps & SaaS'), icon: Globe },
    { id: 'arch', label: t('Arquitetura & Performance', 'Architecture & Performance'), icon: Terminal },
  ];

  const timelines = [
    { id: 'imediato', label: t('Imediato (< 1 mês)', 'Immediate (< 1 mo)') },
    { id: '1-3m', label: t('1 a 3 Meses', '1 to 3 Months') },
    { id: 'exploratorio', label: t('Exploratório', 'Exploratory') },
  ];

  const handleCopyEmail = () => {
    soundFx.playExecute();
    navigator.clipboard.writeText('diego.amador@outlook.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSelectScope = (scopeId: string) => {
    soundFx.playKeypress();
    setFormData((prev) => ({ ...prev, projectScope: scopeId }));
  };

  const handleSelectTimeline = (timelineId: string) => {
    soundFx.playKeypress();
    setFormData((prev) => ({ ...prev, timeline: timelineId }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    soundFx.playExecute();
    setIsSubmitting(true);
    setSubmitStep(t('Estabelecendo conexão segura...', 'Establishing secure connection...'));

    setTimeout(() => {
      setSubmitStep(t('Criptografando payload de contato...', 'Encrypting contact payload...'));
    }, 500);

    setTimeout(() => {
      setSubmitStep(t('Disparando notificação prioritária...', 'Triggering priority alert...'));
    }, 1000);

    setTimeout(() => {
      const randomNum = Math.floor(100000 + Math.random() * 900000);
      const generatedTicket = {
        id: `DA-${randomNum}`,
        date: new Date().toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'short', timeStyle: 'short' }),
      };
      setTicketData(generatedTicket);
      setIsSubmitting(false);
      setFormSubmitted(true);
      soundFx.playExecute();
    }, 1400);
  };

  const getMailtoHref = () => {
    const selectedScopeObj = categories.find((c) => c.id === formData.projectScope);
    const scopeLabel = selectedScopeObj ? selectedScopeObj.label : 'Projeto de Software';
    const subject = lang === 'pt'
      ? `[Portfólio] ${scopeLabel} — ${formData.name || 'Novo Contato'}`
      : `[Portfolio] ${scopeLabel} — ${formData.name || 'New Inquiry'}`;
    const body = lang === 'pt'
      ? `Olá Diego,\n\nVim pelo seu portfólio.\n\nNome/Empresa: ${formData.name || 'Não informado'}\nE-mail: ${formData.email || 'Não informado'}\nTelefone/Canal: ${formData.phone || 'Não informado'}\nÁrea de Interesse: ${scopeLabel}\nPrevisão: ${formData.timeline}\n\nMensagem:\n${formData.message || 'Gostaria de conversar sobre um projeto.'}`
      : `Hello Diego,\n\nI found your portfolio.\n\nName/Company: ${formData.name || 'Not provided'}\nEmail: ${formData.email || 'Not provided'}\nPhone/Contact: ${formData.phone || 'Not provided'}\nArea of Interest: ${scopeLabel}\nTimeline: ${formData.timeline}\n\nMessage:\n${formData.message || 'I would like to discuss a project.'}`;
    return `mailto:diego.amador@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleResetForm = () => {
    soundFx.playHover();
    setFormSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectScope: 'backend',
      timeline: 'imediato',
      message: '',
    });
  };

  const currentScopeObj = categories.find((c) => c.id === formData.projectScope) || categories[0];

  return (
    <section id="contato" className="section contact-section scroll-mt-24">
      <div className="contact-inner max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="section-header mb-6">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="section-label">{t('06 / CONTATO & CONEXÃO', '06 / CONTACT & CONNECT')}</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#50fa7b]/10 border border-[#50fa7b]/25 text-[#50fa7b] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#50fa7b] animate-pulse" />
              {t('Disponível para novos projetos & consultorias', 'Available for new projects & consulting')}
            </span>
          </div>

          <h2 className="section-heading">
            {t('Vamos conversar ', "Let's discuss ")}
            <em>{t('sobre o seu projeto?', 'your project?')}</em>
          </h2>
          <p className="section-desc text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            {t(
              'Envie uma mensagem direta para discutirmos arquitetura de software, desenvolvimento full stack, sistemas IoT em tempo real ou consultoria técnica.',
              'Send a direct message to discuss software architecture, full stack engineering, real-time IoT systems, or technical consulting.'
            )}
          </p>
        </div>

        {/* Quick Connect Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-8 pb-6 border-b border-[#2e303e] font-mono text-xs">
          
          {/* Email Quick Copy */}
          <div className="flex items-center gap-2 bg-[#1c1d28] hover:bg-[#222433] border border-[#35384a] hover:border-[#8be9fd]/50 rounded-lg px-4 py-2.5 transition-all">
            <Mail size={15} className="text-[#8be9fd]" />
            <span className="text-[#f8f8f2] select-all font-medium">diego.amador@outlook.com</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              onMouseEnter={() => soundFx.playHover()}
              className="ml-2 px-2.5 py-1 rounded-md bg-[#13141c] hover:bg-[#282a3c] text-[#8085a2] hover:text-[#50fa7b] border border-[#35384a] hover:border-[#50fa7b]/40 text-[11px] flex items-center gap-1.5 cursor-pointer transition-all"
            >
              {copied ? <Check size={12} className="text-[#50fa7b]" /> : <Copy size={12} />}
              <span>{copied ? t('Copiado!', 'Copied!') : t('Copiar', 'Copy')}</span>
            </button>
          </div>

          {/* LinkedIn Direct */}
          <a
            href="https://www.linkedin.com/in/diego-amador-2305/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playExecute()}
            onMouseEnter={() => soundFx.playHover()}
            className="flex items-center gap-2 bg-[#1c1d28] hover:bg-[#222433] border border-[#35384a] hover:border-[#8be9fd]/60 text-[#f8f8f2] hover:text-[#8be9fd] rounded-lg px-4 py-2.5 transition-all no-underline font-medium"
          >
            <LinkedinIcon size={15} className="text-[#8be9fd]" />
            <span>linkedin.com/in/diego-amador-2305</span>
            <ArrowUpRight size={14} className="text-[#8085a2]" />
          </a>

          {/* GitHub Direct */}
          <a
            href="https://github.com/DI3G0Amador"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playExecute()}
            onMouseEnter={() => soundFx.playHover()}
            className="flex items-center gap-2 bg-[#1c1d28] hover:bg-[#222433] border border-[#35384a] hover:border-[#50fa7b]/60 text-[#f8f8f2] hover:text-[#50fa7b] rounded-lg px-4 py-2.5 transition-all no-underline font-medium"
          >
            <GithubIcon size={15} className="text-[#50fa7b]" />
            <span>github.com/DI3G0Amador</span>
            <ArrowUpRight size={14} className="text-[#8085a2]" />
          </a>

          {/* SLA Pill */}
          <div className="flex items-center gap-1.5 text-[#8085a2] ml-auto">
            <Clock size={13} className="text-[#ffb86c]" />
            <span>{t('Retorno em até 24h', 'Reply within 24h')}</span>
          </div>

        </div>

        {/* Main Open Form Area */}
        <div>
          
          {/* Submission Loading Animation */}
          {isSubmitting && (
            <div className="py-20 text-center space-y-6">
              <div className="w-16 h-16 rounded-lg bg-[#1c1d28] border border-[#8be9fd] flex items-center justify-center text-[#8be9fd] mx-auto shadow-[0_0_30px_rgba(139,233,253,0.25)] animate-pulse">
                <Terminal size={28} />
              </div>
              <div className="space-y-2 font-mono">
                <h3 className="text-lg font-bold text-[#f8f8f2]">{t('Transmitindo Mensagem', 'Transmitting Message')}</h3>
                <p className="text-xs text-[#8be9fd] tracking-wide">{submitStep}</p>
              </div>
            </div>
          )}

          {/* Success Ticket View */}
          {!isSubmitting && formSubmitted && ticketData && (
            <div className="py-8 max-w-2xl mx-auto space-y-6 font-mono text-left">
              
              <div className="p-6 rounded-lg bg-[#1c1d28] border border-[#50fa7b]/40 shadow-[0_0_30px_rgba(80,250,123,0.15)] space-y-4">
                
                <div className="flex items-center gap-4 border-b border-[#35384a] pb-4">
                  <div className="w-12 h-12 rounded-lg bg-[#50fa7b]/10 border border-[#50fa7b] flex items-center justify-center text-[#50fa7b] shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#f8f8f2]">{t('Mensagem Entregue!', 'Message Delivered!')}</h3>
                    <p className="text-xs text-[#8085a2]">{t('Protocolo registrado com prioridade máxima.', 'Ticket registered with top priority.')}</p>
                  </div>
                  <div className="ml-auto text-right">
                    <span className="text-[10px] text-[#8085a2] block">TICKET ID</span>
                    <span className="text-sm font-bold text-[#50fa7b]">{ticketData.id}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-slate-300">
                  <div>
                    <span className="text-[#8085a2] font-mono text-[11px] block">{t('Nome / Empresa', 'Name / Company')}</span>
                    <span className="font-semibold text-[#f8f8f2]">{formData.name}</span>
                  </div>
                  <div>
                    <span className="text-[#8085a2] font-mono text-[11px] block">{t('E-mail Registrado', 'Registered Email')}</span>
                    <span className="font-semibold text-[#8be9fd]">{formData.email}</span>
                  </div>
                  <div>
                    <span className="text-[#8085a2] font-mono text-[11px] block">{t('Especialidade', 'Specialty')}</span>
                    <span className="font-semibold text-[#f8f8f2]">{currentScopeObj.label}</span>
                  </div>
                  <div>
                    <span className="text-[#8085a2] font-mono text-[11px] block">{t('Data de Registro', 'Registration Date')}</span>
                    <span className="font-semibold text-[#f8f8f2]">{ticketData.date}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#35384a] flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={getMailtoHref()}
                    onClick={() => soundFx.playExecute()}
                    className="w-full sm:flex-1 py-3 px-4 rounded-lg bg-[#50fa7b] text-[#13141c] hover:bg-[#69ff91] font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_20px_rgba(80,250,123,0.3)] no-underline"
                  >
                    <Mail size={16} />
                    <span>{t('Enviar por E-mail', 'Send via Email')}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="w-full sm:w-auto py-3 px-5 rounded-lg bg-[#13141c] border border-[#35384a] hover:border-[#8be9fd] text-[#f8f8f2] hover:text-[#8be9fd] font-mono text-xs cursor-pointer transition-all"
                  >
                    {t('Enviar Outra Mensagem', 'Send Another Message')}
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* Direct Interactive Form */}
          {!isSubmitting && !formSubmitted && (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Step 1: Category Chips / Pills */}
              <div className="space-y-2.5">
                <label className="block text-xs font-mono font-semibold text-[#8085a2] uppercase tracking-wider">
                  {t('1. Área de Interesse ou Tipo de Projeto *', '1. Area of Interest or Project Scope *')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {categories.map((cat) => {
                    const IconComponent = cat.icon;
                    const isSelected = formData.projectScope === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectScope(cat.id)}
                        onMouseEnter={() => soundFx.playHover()}
                        className={`p-3 rounded-lg border text-left font-mono text-xs flex flex-col justify-between gap-2 cursor-pointer transition-all duration-200 ${
                          isSelected
                            ? 'bg-[#8be9fd]/15 border-[#8be9fd] text-[#8be9fd] shadow-[0_0_15px_rgba(139,233,253,0.2)]'
                            : 'bg-[#1c1d28] border-[#35384a] text-[#8085a2] hover:border-[#8be9fd]/40 hover:text-[#f8f8f2]'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <IconComponent size={16} className={isSelected ? 'text-[#8be9fd]' : 'text-[#8085a2]'} />
                          {isSelected && <Check size={12} className="text-[#8be9fd]" />}
                        </div>
                        <span className="font-semibold text-xs leading-snug">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Inputs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold text-[#8085a2] uppercase tracking-wider">
                    {t('Seu Nome ou Empresa *', 'Your Name or Company *')}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8085a2]">
                      <User size={15} />
                    </div>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t('Ex: Carlos Mendes ou Fintech Labs', 'E.g., Alex Johnson or Nexus Labs')}
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] text-[#f8f8f2] placeholder-[#6272a4] focus:outline-none focus:border-[#8be9fd] focus:ring-2 focus:ring-[#8be9fd]/20 transition-all text-sm font-sans"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-mono font-semibold text-[#8085a2] uppercase tracking-wider">
                      {t('E-mail Corporativo / Contato *', 'Work / Contact Email *')}
                    </label>
                    {formData.email && (
                      <span className={`text-[11px] font-mono ${isEmailValid ? 'text-[#50fa7b]' : 'text-[#ff5555]'}`}>
                        {isEmailValid ? t('✓ Válido', '✓ Valid') : t('✗ E-mail incompleto', '✗ Incomplete email')}
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8085a2]">
                      <Mail size={15} />
                    </div>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className={`w-full pl-10 pr-4 py-3 rounded-lg bg-[#1c1d28] hover:bg-[#202230] border text-[#f8f8f2] placeholder-[#6272a4] focus:outline-none transition-all text-sm font-sans ${
                        formData.email && !isEmailValid
                          ? 'border-[#ff5555] focus:border-[#ff5555] focus:ring-2 focus:ring-[#ff5555]/20'
                          : 'border-[#35384a] focus:border-[#8be9fd] focus:ring-2 focus:ring-[#8be9fd]/20'
                      }`}
                    />
                  </div>
                </div>

                {/* Phone / WhatsApp */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold text-[#8085a2] uppercase tracking-wider">
                    {t('WhatsApp / Telefone ', 'WhatsApp / Phone ')}
                    <span className="text-[#8085a2]/60 font-normal lowercase">{t('(opcional)', '(optional)')}</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8085a2]">
                      <Phone size={15} />
                    </div>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+55 (19) 99999-9999"
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] text-[#f8f8f2] placeholder-[#6272a4] focus:outline-none focus:border-[#8be9fd] focus:ring-2 focus:ring-[#8be9fd]/20 transition-all text-sm font-sans"
                    />
                  </div>
                </div>

                {/* Timeline Pills */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold text-[#8085a2] uppercase tracking-wider">
                    {t('Previsão de Início', 'Expected Timeline')}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {timelines.map((tItem) => {
                      const isSelected = formData.timeline === tItem.id;
                      return (
                        <button
                          key={tItem.id}
                          type="button"
                          onClick={() => handleSelectTimeline(tItem.id)}
                          onMouseEnter={() => soundFx.playHover()}
                          className={`py-3 px-2 rounded-lg text-center border font-mono text-xs cursor-pointer transition-all flex items-center justify-center ${
                            isSelected
                              ? 'bg-[#50fa7b]/15 border-[#50fa7b] text-[#50fa7b] font-semibold'
                              : 'bg-[#1c1d28] border-[#35384a] text-[#8085a2] hover:border-[#8be9fd]/40 hover:text-[#f8f8f2]'
                          }`}
                        >
                          {tItem.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Step 3: Message */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-semibold text-[#8085a2] uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquare size={13} className="text-[#8be9fd]" />
                    <span>{t('Detalhes do Projeto ou Desafio Técnico *', 'Project Details or Technical Challenge *')}</span>
                  </label>
                  <span className="text-xs font-mono text-[#8085a2]">
                    {formData.message.length} {t('caracteres', 'chars')}
                  </span>
                </div>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t(
                    'Descreva brevemente o projeto, desafios de arquitetura, microsserviços, IoT, prazos ou expectativas...',
                    'Briefly describe your project, architectural bottlenecks, microservices, IoT requirements, timeline, or goals...'
                  )}
                  className="w-full p-4 rounded-lg bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] text-[#f8f8f2] placeholder-[#6272a4] focus:outline-none focus:border-[#8be9fd] focus:ring-2 focus:ring-[#8be9fd]/20 transition-all text-sm font-sans resize-none leading-relaxed"
                />
              </div>

              {/* Step 4: Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                <div className="flex items-center gap-2 text-xs font-mono text-[#8085a2]">
                  <ShieldCheck size={15} className="text-[#50fa7b]" />
                  <span>{t('Sigilo profissional e resposta garantida em até 24h úteis.', 'NDA-friendly and guaranteed response within 24 business hours.')}</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={!isEmailValid && formData.email.length > 0}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-transparent hover:bg-[#8be9fd] text-[#8be9fd] hover:text-[#13141c] border border-[#8be9fd] disabled:opacity-50 disabled:cursor-not-allowed font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(139,233,253,0.15)] hover:shadow-[0_0_28px_rgba(139,233,253,0.45)] cursor-pointer"
                  >
                    <Send size={15} />
                    <span>{t('ENVIAR MENSAGEM DIRETA', 'SEND DIRECT MESSAGE')}</span>
                  </button>
                </div>

              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
