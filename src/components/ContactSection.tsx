import React, { useState } from 'react';
import { Mail, Send, Check, Terminal, ShieldCheck, Copy } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { soundFx } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectScope: 'desenhar',
    message: '',
  });

  const handleCopyEmail = () => {
    soundFx.playExecute();
    navigator.clipboard.writeText('diego.amador@outlook.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playExecute();
    setFormSubmitted(true);
  };

  return (
    <section id="contato" className="section contact-section">
      <div className="contact-inner">
        <span className="section-label">06 / Contato</span>
        
        <h2 className="contact-heading">
          Vamos fazer<br />
          <em>acontecer?</em>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          {/* Direct Links Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-slate-200 font-sans text-lg leading-relaxed">
              Aberto a conexões e trocas de experiências sobre Engenharia e Arquitetura de Software, IoT Industrial e Inteligência Artificial.
            </p>

            <div className="space-y-4 font-mono text-xs">
              
              {/* LinkedIn Direct */}
              <a
                href="https://www.linkedin.com/in/diego-amador-2305/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded bg-[#070d09] border border-[#00ff66]/40 hover:border-[#00ff66] transition-all no-underline group shadow-[0_0_20px_rgba(0,255,102,0.1)]"
                onClick={() => soundFx.playExecute()}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded bg-[#00ff66] text-black font-bold">
                    <LinkedinIcon size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">LinkedIn Profissional</span>
                    <span className="text-sm font-bold text-white group-hover:text-[#00ff66] transition-colors">
                      linkedin.com/in/diego-amador-2305
                    </span>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded bg-[#00ff66] text-black font-bold">
                  CONECTAR ➔
                </span>
              </a>

              {/* Email Direct */}
              <div className="flex items-center justify-between p-4 rounded bg-[#070d09] border border-[#18291d]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded bg-[#020403] text-[#00ff66]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">E-mail Direto</span>
                    <span className="text-sm font-bold text-slate-200">
                      diego.amador@outlook.com
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#020403] text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? <Check size={14} className="text-[#00ff66]" /> : <Copy size={14} />}
                  <span>{copied ? 'COPIADO!' : 'COPIAR'}</span>
                </button>
              </div>

            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 p-8 rounded-lg bg-[#070d09] border border-[#18291d]">
            
            <div className="flex items-center justify-between border-b border-[#18291d] pb-4 mb-6 font-mono text-xs text-[#00ff66] font-bold">
              <div className="flex items-center gap-2">
                <Terminal size={16} />
                <span>SOLICITAÇÃO DE CONTATO DIRETO</span>
              </div>
            </div>

            {formSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-md bg-[#020403] border border-[#00ff66] flex items-center justify-center text-[#00ff66] mx-auto">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-bold font-display text-white">
                  Mensagem Transmitida!
                </h3>
                <p className="text-slate-300 font-mono text-sm max-w-md mx-auto">
                  Obrigado pelo contato. Retornarei diretamente em diego.amador@outlook.com.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="header-contact text-xs mt-4 cursor-pointer"
                >
                  ENVIAR OUTRA MENSAGEM
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 mb-1.5">&gt; SEU NOME / EMPRESA:</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: Romi / TechCorp"
                      className="w-full px-3.5 py-2.5 rounded bg-[#020403] border border-[#18291d] text-slate-100 focus:outline-none focus:border-[#00ff66] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1.5">&gt; SEU E-MAIL:</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="voce@empresa.com"
                      className="w-full px-3.5 py-2.5 rounded bg-[#020403] border border-[#18291d] text-slate-100 focus:outline-none focus:border-[#00ff66] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1.5">&gt; ASSUNTO / NECESSIDADE:</label>
                  <select
                    value={formData.projectScope}
                    onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded bg-[#020403] border border-[#18291d] text-slate-100 focus:outline-none focus:border-[#00ff66] transition-colors"
                  >
                    <option value="desenhar">Arquitetura de Software & Reengenharia (15s ➔ 3s)</option>
                    <option value="iot">IoT Industrial & Comunicação MQTT / Real-Time</option>
                    <option value="saas">Solução SaaS Multi-Tenant (Supabase & React/Next.js)</option>
                    <option value="ia">Integração de IA (OpenAI / Gemini / Prompting)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1.5">&gt; MENSAGEM:</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Escreva brevemente sua ideia ou necessidade..."
                    className="w-full px-3.5 py-2.5 rounded bg-[#020403] border border-[#18291d] text-slate-100 focus:outline-none focus:border-[#00ff66] transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="header-contact w-full text-center justify-center font-bold mt-2 cursor-pointer"
                >
                  <Send size={14} className="inline mr-2" />
                  <span>TRANSMITIR MENSAGEM ➔</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* Footer */}
        <div className="contact-footer">
          <div>
            <span className="section-label">E-mail Direto</span>
            <a className="contact-mail" href="mailto:diego.amador@outlook.com">
              diego.amador@outlook.com
            </a>
          </div>
          <a href="https://www.linkedin.com/in/diego-amador-2305/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

      </div>
    </section>
  );
};
