import { useState } from 'react';
import { Cpu, Server, Database, Zap } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const ArchitectureEstimator: React.FC = () => {
  const [usersScale, setUsersScale] = useState<'1k' | '25k' | '100k' | '1M'>('25k');
  const [workloadType, setWorkloadType] = useState<'fintech' | 'realtime' | 'ai' | 'saas'>('saas');
  const [availability, setAvailability] = useState<'99.9' | '99.99' | '99.999'>('99.99');

  const getArchitectureSpecs = () => {
    let gateway = 'Go / Node.js API Gateway (Reverse Proxy)';
    let compute = 'Docker / ECS Fargate Containers';
    let database = 'PostgreSQL Primary + Read Replica';
    let cache = 'Redis Single Node';
    let messaging = 'RabbitMQ Event Queue';
    let infraEst = '$150 - $450 / mês';
    let keyChallenge = 'Garantir resposta rápida com cache inteligente e prevenir gargalos em requisições concorrentes.';

    if (usersScale === '100k' || usersScale === '1M') {
      compute = 'Kubernetes (EKS / GKE) Cluster auto-scalable';
      database = 'PostgreSQL Distributed / Aurora Serverless v2 + Sharding';
      cache = 'Redis Cluster (Multi-AZ in-memory cache)';
      messaging = 'Apache Kafka Event Streaming Bus';
    }

    if (workloadType === 'fintech') {
      gateway = 'Go (Golang) High-Throughput API Gateway (Zero-Allocation)';
      keyChallenge = 'Consistência ACID estrita, idempotência de pagamentos, audit log imutável e proteção contra Race Conditions.';
      infraEst = usersScale === '1M' ? '$2,500 - $6,000 / mês' : '$600 - $1,800 / mês';
    } else if (workloadType === 'realtime') {
      gateway = 'Go WebSocket Cluster + Load Balancer sticky sessions';
      keyChallenge = 'Manter 50.000+ conexões simultâneas de WebSockets sem estouro de memória.';
      infraEst = usersScale === '1M' ? '$1,800 - $4,500 / mês' : '$400 - $1,200 / mês';
    } else if (workloadType === 'ai') {
      compute = 'Python FastAPI Workers + GPU Auto-scaling + Go Task Queue';
      keyChallenge = 'Gerenciamento de filas pesadas de Inferência de IA e streaming de respostas (SSE/gRPC).';
      infraEst = usersScale === '1M' ? '$3,500 - $10,000+ / mês' : '$800 - $2,500 / mês';
    }

    return { gateway, compute, database, cache, messaging, infraEst, keyChallenge };
  };

  const specs = getArchitectureSpecs();

  return (
    <section id="arquitetura" className="section bg-[#040805]">
      <div className="section-grid mb-12">
        <span className="section-label">03 / DIMENSIONAMENTO INTERATIVO</span>
        <h2 className="section-heading">
          Simulador de <em>Estrutura & Carga</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 font-mono text-xs">
          
          {/* 1. Scale */}
          <div className="p-6 rounded-lg bg-[#070e0a] border border-[#18291d]">
            <label className="block text-slate-400 uppercase tracking-wider mb-3">
              1. Escala Estimada de Usuários Ativos
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: '1k', label: '1,000 (MVP)' },
                { id: '25k', label: '25,000 (Tração)' },
                { id: '100k', label: '100,000 (Escala)' },
                { id: '1M', label: '1,000,000+ (High Load)' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    soundFx.playHover();
                    setUsersScale(item.id as any);
                  }}
                  className={`p-3 rounded border text-left transition-all cursor-pointer ${
                    usersScale === item.id
                      ? 'bg-[#00ff66] text-black font-bold border-[#00ff66] shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                      : 'bg-[#030604] text-slate-300 border-[#18291d] hover:border-[#253d2c]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Workload */}
          <div className="p-6 rounded-lg bg-[#070e0a] border border-[#18291d]">
            <label className="block text-slate-400 uppercase tracking-wider mb-3">
              2. Perfil de Carga da Aplicação
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'saas', label: 'SaaS / B2B Web' },
                { id: 'fintech', label: 'Fintech / Transações' },
                { id: 'realtime', label: 'Real-time / Chat' },
                { id: 'ai', label: 'IA & Heavy Data' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    soundFx.playHover();
                    setWorkloadType(item.id as any);
                  }}
                  className={`p-3 rounded border text-left transition-all cursor-pointer ${
                    workloadType === item.id
                      ? 'bg-[#e6f9ed] text-black font-bold border-[#e6f9ed]'
                      : 'bg-[#030604] text-slate-300 border-[#18291d] hover:border-[#253d2c]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Availability */}
          <div className="p-6 rounded-lg bg-[#070e0a] border border-[#18291d]">
            <label className="block text-slate-400 uppercase tracking-wider mb-3">
              3. Meta de Disponibilidade (SLA)
            </label>
            <div className="flex gap-2">
              {[
                { id: '99.9', label: '99.9% (Normal)' },
                { id: '99.99', label: '99.99% (Alta Risco)' },
                { id: '99.999', label: '99.999% (Multi-region)' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    soundFx.playHover();
                    setAvailability(item.id as any);
                  }}
                  className={`flex-1 p-2.5 rounded border text-center transition-all cursor-pointer ${
                    availability === item.id
                      ? 'bg-[#0f1f14] text-[#00ff66] font-bold border-[#00ff66]'
                      : 'bg-[#030604] text-slate-300 border-[#18291d] hover:border-[#253d2c]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Display Column */}
        <div className="lg:col-span-7 p-8 rounded-lg bg-[#08120a] border border-[#00ff66]/40 space-y-6 font-mono text-sm shadow-[0_0_30px_rgba(0,255,102,0.1)]">
          
          <div className="flex items-center justify-between border-b border-[#18291d] pb-4">
            <div>
              <span className="text-xs text-[#00ff66] uppercase font-bold tracking-wider block">BLUEPRINT DE ESTRUTURA</span>
              <h3 className="text-xl font-bold text-white mt-1">
                Topology // {usersScale.toUpperCase()} USERS
              </h3>
            </div>
            <div className="px-3 py-1 rounded bg-[#020403] border border-[#18291d] text-slate-300 text-xs">
              SLA Target: {availability}%
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 rounded bg-[#030604] border border-[#18291d]">
              <Zap className="text-[#00ff66] shrink-0 mt-0.5" size={18} />
              <div>
                <span className="text-xs text-slate-400 block">Gateway & Roteamento:</span>
                <span className="text-slate-100 font-semibold">{specs.gateway}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded bg-[#030604] border border-[#18291d]">
              <Cpu className="text-emerald-400 shrink-0 mt-0.5" size={18} />
              <div>
                <span className="text-xs text-slate-400 block">Processamento / Compute:</span>
                <span className="text-slate-100 font-semibold">{specs.compute}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded bg-[#030604] border border-[#18291d]">
              <Database className="text-[#00ff66] shrink-0 mt-0.5" size={18} />
              <div>
                <span className="text-xs text-slate-400 block">Banco de Dados & Cache:</span>
                <span className="text-slate-100 font-semibold">{specs.database} + {specs.cache}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded bg-[#030604] border border-[#18291d]">
              <Server className="text-emerald-400 shrink-0 mt-0.5" size={18} />
              <div>
                <span className="text-xs text-slate-400 block">Filas / Event Streaming:</span>
                <span className="text-slate-100 font-semibold">{specs.messaging}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded bg-[#020403] border border-[#00ff66]/30 space-y-1">
            <span className="text-xs text-[#00ff66] font-bold block uppercase tracking-wider">
              ⚠️ PRINCIPAL DESAFIO TÉCNICO A EVITAR:
            </span>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              {specs.keyChallenge}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#18291d]">
            <div>
              <span className="text-xs text-slate-400 block">Estimativa de Custo Cloud:</span>
              <span className="text-xl font-bold text-[#00ff66]">{specs.infraEst}</span>
            </div>

            <a
              href="https://www.linkedin.com/in/diego-amador-2305/"
              target="_blank"
              rel="noopener noreferrer"
              className="header-contact no-underline text-center justify-center font-bold"
              onClick={() => soundFx.playExecute()}
            >
              <span>SOLICITAR ESTRUTURA ➔</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
