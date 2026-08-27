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
          { text: 'PAPEL: Engenheiro & Arquiteto de Software Full Stack', type: 'output' },
          { text: 'ATUAÇÃO: Romi Squad Especializada (Monitoramento Industrial, IoT & IA)', type: 'output' },
          { text: 'FORMAÇÃO: Pós-graduando em Arquitetura de Software (FACUMINAS) + Graduação Fatec', type: 'output' }
        );
        break;

      case 'architecture':
      case 'impact':
        newHistory.push(
          { text: 'IMPACTOS DE ARQUITETURA:', type: 'accent' },
          { text: '⚡ Otimização de Performance: Redução de 80% no tempo de resposta (15s ➔ 3s).', type: 'output' },
          { text: '📡 Escalabilidade IoT: Migração estratégica de Socket.io para MQTT para dados industriais de alta vazão.', type: 'output' },
          { text: '☁️ Arquitetura Multi-Tenant: Estruturas escaláveis e seguras com Supabase RLS e APIs RESTful.', type: 'output' }
        );
        break;

      case 'skills':
        newHistory.push(
          { text: 'PRINCIPAIS TECNOLOGIAS:', type: 'accent' },
          { text: '• Backend & Arquitetura: Node.js, TypeScript, Python, PostgreSQL, Supabase RLS, Docker, Linux, APIs RESTful.', type: 'output' },
          { text: '• IoT & Realtime: Protocolo MQTT, WebSockets, Coleta de dados industriais Romi.', type: 'output' },
          { text: '• Frontend: React, Next.js, PWAs, Tailwind CSS, TanStack Router/Query.', type: 'output' },
          { text: '• IA & Automação: Integração OpenAI/Gemini, Prompt Engineering, Power Apps.', type: 'output' }
        );
        break;

      case 'education':
        newHistory.push(
          { text: 'FORMAÇÃO ACADÊMICA & MENTORIA:', type: 'accent' },
          { text: '🎓 Pós-Graduação em Arquitetura de Software - FACUMINAS (Em andamento)', type: 'output' },
          { text: '🎓 Graduação em Tecnologia - Fatec Americana', type: 'output' },
          { text: '👥 Mentoria Técnica: Liderança e formação de novos desenvolvedores na Romi.', type: 'output' }
        );
        break;

      case 'projects':
        newHistory.push(
          { text: 'CASES PRINCIPAIS:', type: 'accent' },
          { text: '1. Monitoramento Industrial Romi (IoT & MQTT)', type: 'output' },
          { text: '2. Reengenharia de Performance Legada (80% Redução de Carga)', type: 'output' },
          { text: '3. Solução SaaS Multi-Tenant & Assistentes IA', type: 'output' }
        );
        break;

      case 'contact':
        newHistory.push(
          { text: 'CANAIS DE CONTATO:', type: 'accent' },
          { text: '✉️ E-mail: diego.amador@outlook.com', type: 'output' },
          { text: '💼 LinkedIn: https://linkedin.com/in/diego-amador-2305', type: 'output' }
        );
        break;

      case 'clear':
        setHistory([]);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="w-full max-w-3xl h-[520px] bg-[#14151e] border border-[#8be9fd] rounded-lg shadow-[0_0_50px_rgba(139,233,253,0.25)] flex flex-col overflow-hidden font-mono text-sm">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#1f202b] border-b border-[#363847] select-none">
          <div className="flex items-center gap-2 text-xs text-[#50fa7b] font-bold">
            <TerminalIcon size={16} />
            <span>diego-amador@romi-architecture-cli:~</span>
          </div>
          <button
            onClick={() => {
              soundFx.playExecute();
              onClose();
            }}
            className="p-1 rounded text-[#6272a4] hover:text-[#f8f8f2] hover:bg-[#363847] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-2 bg-[#14151e]">
          {history.map((line, idx) => (
            <div
              key={idx}
              className={`leading-relaxed ${
                line.type === 'input'
                  ? 'text-[#f8f8f2] font-semibold'
                  : line.type === 'accent'
                  ? 'text-[#ffb86c] font-bold'
                  : line.type === 'system'
                  ? 'text-[#8be9fd]'
                  : line.type === 'error'
                  ? 'text-[#ff5555]'
                  : 'text-[#6272a4]'
              }`}
            >
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-5 py-3.5 bg-[#1f202b] border-t border-[#363847]">
          <span className="text-[#ffb86c] font-bold">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Digite "help", "whoami", "architecture" ou "contact"...'
            className="flex-1 bg-transparent text-[#f8f8f2] focus:outline-none font-mono text-sm caret-[#8be9fd]"
          />
          <button
            onClick={() => handleCommand(inputVal)}
            className="text-[#6272a4] hover:text-[#ffb86c] transition-colors cursor-pointer"
          >
            <CornerDownLeft size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
