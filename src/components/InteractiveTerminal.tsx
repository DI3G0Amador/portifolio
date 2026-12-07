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
    { text: '  DIEGO AMADOR // FULL STACK & AI ENGINEER CLI v4.0.0', type: 'accent' },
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
          { text: '  whoami       - Perfil de Diego Amador (15+ anos, ROMI Pulse IoT & IA)', type: 'output' },
          { text: '  architecture - Impacto de performance (83%), MQTT e CI/CD zero-downtime', type: 'output' },
          { text: '  skills       - Stack técnica (TS, Node, React, Python, Go, MCP)', type: 'output' },
          { text: '  education    - Pós-Graduação (Instituto Faculeste), FATEC e ETEC', type: 'output' },
          { text: '  projects     - Synfrac, Pulse Industrial IoT e AI Image Forensics', type: 'output' },
          { text: '  contact      - E-mail, LinkedIn e GitHub', type: 'output' },
          { text: '  clear        - Limpar a tela do terminal', type: 'output' },
          { text: '  exit         - Fechar o terminal CLI', type: 'output' }
        );
        break;

      case 'whoami':
        newHistory.push(
          { text: 'NOME: Diego Luiz Amador da Silva', type: 'accent' },
          { text: 'PAPEL: Full Stack & AI-Native Software Engineer (15+ anos em tecnologia)', type: 'output' },
          { text: 'ATUAÇÃO: ROMI S.A. — Plataforma Pulse (Industrial IoT & 100+ Máquinas CNC)', type: 'output' },
          { text: 'FORMAÇÃO: Pós-graduando em Arquitetura de Software (Instituto Faculeste) + FATEC Americana', type: 'output' }
        );
        break;

      case 'architecture':
      case 'impact':
        newHistory.push(
          { text: 'IMPACTOS DE ARQUITETURA:', type: 'accent' },
          { text: '⚡ Performance Web: Redução de 83% no carregamento (18s → 3s) com React 19, Vite, Tailwind e Redux.', type: 'output' },
          { text: '📡 Edge IoT & MQTT: Agente Node.js paralelo + Mosquitto + fila em RAM em lote (99,9% uptime em 100+ CNC).', type: 'output' },
          { text: '🐳 CI/CD Zero-Downtime: Migração de Cloud Foundry para Docker Compose, Gitea, Drone CI, Nginx, Portainer e serviços em Go.', type: 'output' },
          { text: '🤖 AI Enablement: Spec-Driven Development e Quality Gates com IA (+30% de velocidade de entrega).', type: 'output' }
        );
        break;

      case 'skills':
        newHistory.push(
          { text: 'PRINCIPAIS TECNOLOGIAS:', type: 'accent' },
          { text: '• Linguagens & Backend: TypeScript, Node.js, Express, Python, FastAPI, Go (Golang), PocketBase, PostgreSQL.', type: 'output' },
          { text: '• Frontend: React 19, Vite, Tailwind CSS, Redux, TanStack Router/Query.', type: 'output' },
          { text: '• IA & Fluxos Agênticos: MCP, AI Agents, CrewAI, RAG, Spec-Driven Dev, Quality Gates, Power Apps/Automate.', type: 'output' },
          { text: '• IoT & DevOps: Industrial IoT, MQTT (Mosquitto), WebSockets, Docker, k3s, Drone CI, Gitea, Nginx, Portainer, Linux.', type: 'output' }
        );
        break;

      case 'education':
        newHistory.push(
          { text: 'FORMAÇÃO ACADÊMICA & MENTORIA:', type: 'accent' },
          { text: '🎓 Pós-graduação em Arquitetura de Software — Instituto Faculeste (Ago 2026 – Atual)', type: 'output' },
          { text: '🎓 Tecnólogo em Tecnologia da Informação — FATEC Americana (2012 – 2016)', type: 'output' },
          { text: '🎓 Técnico em Informática — ETEC Polivalente de Americana (2010 – 2011)', type: 'output' },
          { text: '👥 Mentoria Técnica: Mentoria de 4 desenvolvedores e estagiários, Code Reviews e webinars de IA.', type: 'output' }
        );
        break;

      case 'projects':
        newHistory.push(
          { text: 'PROJETOS EM DESTAQUE:', type: 'accent' },
          { text: '1. Synfrac — Plataforma Developer & Deployment AI-Native (MCP, Quality Gates, CI/CD, Go/TS/Python)', type: 'output' },
          { text: '2. Pulse Industrial IoT — Telemetria em 100+ CNCs (99,9% uptime, -83% carga, CI/CD zero-downtime)', type: 'output' },
          { text: '3. AI Image Authenticity & Forensics Analyzer — 95% de precisão (ELA, ML, LLM e CrewAI)', type: 'output' }
        );
        break;

      case 'contact':
        newHistory.push(
          { text: 'CANAIS DE CONTATO:', type: 'accent' },
          { text: '✉️ E-mail: diego.amador@outlook.com', type: 'output' },
          { text: '💼 LinkedIn: https://linkedin.com/in/diego-amador-2305', type: 'output' },
          { text: '🐙 GitHub: https://github.com/DI3G0Amador', type: 'output' }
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
            <span>diego-amador@fullstack-ai-cli:~</span>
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
