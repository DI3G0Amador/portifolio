import React, { useState, useRef, useEffect } from 'react';
import { X, Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'system' | 'accent';
}

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: '=======================================================', type: 'system' },
    { text: '  DIEGO AMADOR // SOFTWARE ARCHITECT & IOT CLI v3.2.0', type: 'accent' },
    { text: '  Digite "help" para ver a lista de comandos disponíveis.', type: 'system' },
    { text: '=======================================================', type: 'system' },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    const newHistory: TerminalLine[] = [...history, { text: `> ${cmdStr}`, type: 'input' }];

    switch (trimmed) {
      case 'help':
        newHistory.push(
          { text: 'Comandos Disponíveis:', type: 'accent' },
          { text: '  whoami       - Perfil de Diego Amador (Romi Squad & Arquitetura)', type: 'output' },
          { text: '  architecture - Impacto de performance e migração MQTT', type: 'output' },
          { text: '  skills       - Stacks técnicas e tecnologias', type: 'output' },
          { text: '  education    - Pós-Graduação (FACUMINAS) & Fatec Americana', type: 'output' },
          { text: '  projects     - Cases reais de otimização 80% e IoT', type: 'output' },
          { text: '  contact      - E-mail direto (diego.amador@outlook.com) e LinkedIn', type: 'output' },
          { text: '  clear        - Limpar a tela do terminal', type: 'output' },
          { text: '  exit         - Fechar o terminal CLI', type: 'output' }
        );
        break;

      case 'whoami':
        newHistory.push(
          { text: 'NOME: Diego Amador', type: 'accent' },
          { text: 'CARGO: Engenheiro e Arquiteto de Software Full Stack', type: 'output' },
          { text: 'SQUAD: Romi (Modernização de Monitoramento de Máquinas Industriais)', type: 'output' },
          { text: 'FORMAÇÃO: Pós-Graduando em Arquitetura de Software (FACUMINAS)', type: 'system' }
        );
        break;

      case 'architecture':
        newHistory.push(
          { text: '[ ARQUITETURA & IMPACTO TÉCNICO ]', type: 'accent' },
          { text: '• Reengenharia de Sistemas: Redução de 80% no tempo de resposta (15s ➔ 3s).', type: 'output' },
          { text: '• IoT & Migração Real-time: Substituição de Socket.io por MQTT para dados de alta vazão.', type: 'output' },
          { text: '• Soluções SaaS: Arquitetura Multi-Tenant com RLS Supabase e PWAs em React/Next.js.', type: 'system' }
        );
        break;

      case 'skills':
        newHistory.push(
          { text: 'STACK TÉCNICA:', type: 'accent' },
          { text: '  • Linguagens & Web: TypeScript, JavaScript, Python, Node.js, React, Next.js, Tailwind CSS', type: 'output' },
          { text: '  • Banco & Arquitetura: PostgreSQL, Supabase (RLS & Auth), APIs RESTful', type: 'output' },
          { text: '  • IoT & Tempo Real: MQTT, Socket.io, WebSockets, Coleta Industrial', type: 'output' },
          { text: '  • DevOps & Ferramentas: Linux, Docker, Git, GitHub, VS Code, OpenAI/Gemini APIs', type: 'output' }
        );
        break;

      case 'education':
        newHistory.push(
          { text: 'FORMAÇÃO & MENTORIA:', type: 'accent' },
          { text: '  1. Pós-Graduação em Arquitetura de Software (FACUMINAS)', type: 'output' },
          { text: '  2. Graduação em Tecnologia (Fatec Americana)', type: 'output' },
          { text: '  3. Mentoria de Estagiários (Boas Práticas, Arquitetura & Code Review)', type: 'system' }
        );
        break;

      case 'contact':
        newHistory.push(
          { text: 'E-MAIL: diego.amador@outlook.com', type: 'accent' },
          { text: 'LINKEDIN: https://www.linkedin.com/in/diego-amador-2305/', type: 'output' },
          { text: 'STATUS: Aberto a conexões sobre Arquitetura de Software, IoT e IA.', type: 'system' }
        );
        break;

      case 'projects':
        newHistory.push(
          { text: 'CASES DE SUCESSO:', type: 'accent' },
          { text: '  1. Romi IoT Machine Monitoring (Socket.io ➔ MQTT Migration)', type: 'output' },
          { text: '  2. Otimização de Performance Legada (15s ➔ 3s)', type: 'output' },
          { text: '  3. SaaS Multi-Tenant & IA Integration (Supabase + OpenAI/Gemini)', type: 'output' }
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        return;

      case '':
        break;

      default:
        newHistory.push({ text: `Comando não reconhecido: "${trimmed}". Digite "help" para auxílio.`, type: 'error' });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    soundFx.playKeypress();
    if (e.key === 'Enter') {
      soundFx.playExecute();
      handleCommand(inputVal);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg">
      <div className="w-full max-w-3xl h-[520px] bg-[#020403] border border-[#00ff66] rounded-lg shadow-[0_0_50px_rgba(0,255,102,0.2)] flex flex-col overflow-hidden font-mono text-sm">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#070d09] border-b border-[#18291d] select-none">
          <div className="flex items-center gap-2 text-xs text-[#00ff66] font-bold">
            <TerminalIcon size={16} />
            <span>diego-amador@romi-architecture-cli:~</span>
          </div>
          <button
            onClick={() => {
              soundFx.playExecute();
              onClose();
            }}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-[#18291d] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-2 bg-[#020403]">
          {history.map((line, idx) => (
            <div
              key={idx}
              className={`leading-relaxed ${
                line.type === 'input'
                  ? 'text-slate-200 font-semibold'
                  : line.type === 'accent'
                  ? 'text-[#00ff66] font-bold'
                  : line.type === 'system'
                  ? 'text-emerald-400'
                  : line.type === 'error'
                  ? 'text-rose-400'
                  : 'text-slate-400'
              }`}
            >
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-5 py-3.5 bg-[#070d09] border-t border-[#18291d]">
          <span className="text-[#00ff66] font-bold">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Digite "help", "whoami", "architecture" ou "contact"...'
            className="flex-1 bg-transparent text-slate-100 focus:outline-none font-mono text-sm caret-[#00ff66]"
          />
          <button
            onClick={() => handleCommand(inputVal)}
            className="text-slate-400 hover:text-[#00ff66] transition-colors cursor-pointer"
          >
            <CornerDownLeft size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
