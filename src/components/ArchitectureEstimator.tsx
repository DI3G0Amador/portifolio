import React, { useState } from 'react';
import { Cpu, Server, Database, Zap, Lock, ArrowRight, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const ArchitectureEstimator: React.FC = () => {
  const [scale, setScale] = useState<'1k' | '25k' | '100k' | '1M'>('25k');
  const [workload, setWorkload] = useState<'saas' | 'fintech' | 'realtime' | 'ai'>('saas');

  const getSpecs = () => {
    let scaleLabel = '25.000 Usuários Ativos (Fase de Tração)';
    let gateway = 'Go / Node.js Reverse Proxy & Rate Limiting';
    let compute = 'ECS Containers / Docker Auto-Scale';
    let database = 'PostgreSQL Primary + Read Replica';
    let cache = 'Redis In-Memory Cache';
    let messaging = 'RabbitMQ / SQS Event Queue';
    let challenge = 'Garantir resposta rápida com cache inteligente e prevenir concorrência em requisições simultâneas.';

    if (scale === '1k') {
      scaleLabel = '1.000 Usuários Ativos (MVP / Validação)';
      compute = 'Container VPS Otimizado (Docker)';
      database = 'PostgreSQL Single Instance Otimizado';
      cache = 'Redis Cache Local';
      messaging = 'BullMQ Background Jobs';
      challenge = 'Estrutura enxuta para validação rápida com baixo custo e zero débito técnico.';
    } else if (scale === '100k') {
      scaleLabel = '100.000 Usuários Ativos (Escala Acelerada)';
      compute = 'Cluster Kubernetes (EKS / GKE) Auto-Scalable';
      database = 'PostgreSQL Distribuído com Read Replicas';
      cache = 'Redis Cluster Multi-AZ';
      messaging = 'Apache Kafka / RabbitMQ Distribuído';
      challenge = 'Eliminar gargalos de banco e manter alta vazão em picos repentinos de tráfego.';
    } else if (scale === '1M') {
      scaleLabel = '1.000.000+ Usuários (Enterprise / High Load)';
      compute = 'Kubernetes Multi-Region + Istio Mesh';
      database = 'Aurora Serverless v2 + Sharding & Particionamento';
      cache = 'Redis In-Memory Cluster Mesh';
      messaging = 'Apache Kafka Event Streaming Bus';
      challenge = 'Garantir latência global < 50ms com tolerância a particionamento de rede.';
    }

    if (workload === 'fintech') {
      gateway = 'Go High-Throughput Gateway (Zero-Allocation)';
      challenge = 'Consistência ACID estrita, idempotência de pagamentos, audit log e proteção contra Race Conditions.';
    } else if (workload === 'realtime') {
      gateway = 'Go WebSocket Cluster + Sticky Session LB';
      challenge = 'Sustentar 50.000+ conexões simultâneas de WebSockets / MQTT sem estouro de memória.';
    } else if (workload === 'ai') {
      compute = 'FastAPI Workers + GPU Auto-scaling + Go Task Dispatcher';
      challenge = 'Gerenciamento de filas pesadas de Inferência de IA, pooling de GPUs e streaming de respostas.';
    }

    return { scaleLabel, gateway, compute, database, cache, messaging, challenge };
  };

  const specs = getSpecs();

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    soundFx.playExecute();
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="arquitetura" className="section">
      <div className="section-header">
        <span className="section-label">03 / DIMENSIONAMENTO INTERATIVO</span>
        <h2 className="section-heading">
          Simulador de <em>Estrutura & Arquitetura</em>
        </h2>
        <p className="section-desc">
          Selecione a escala e o tipo do seu sistema para visualizar a topologia recomendada e os principais desafios técnicos.
        </p>
      </div>

      {/* Main Unified Calculator Card */}
      <div className="w-full bg-[#161722] border border-[#2e303e] rounded-2xl p-6 md:p-8 space-y-8 shadow-2xl">
        
        {/* Step 1: Scale Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#8be9fd] uppercase tracking-wider flex items-center gap-2">
              <Sparkles size={14} />
              <span>1. Escala Estimada de Usuários</span>
            </span>
            <span className="text-xs font-mono text-[#8085a2]">{scale.toUpperCase()}</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { id: '1k', title: '1.000', sub: 'MVP Inicial' },
              { id: '25k', title: '25.000', sub: 'Tração' },
              { id: '100k', title: '100.000', sub: 'Escala' },
              { id: '1M', title: '1.000.000+', sub: 'Enterprise' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFx.playHover();
                  setScale(item.id as any);
                }}
                className={`py-3.5 px-4 rounded-xl border text-center transition-all cursor-pointer ${
                  scale === item.id
                    ? 'bg-[#8be9fd]/15 border-[#8be9fd] text-[#f8f8f2] shadow-[0_0_20px_rgba(139,233,253,0.2)] ring-1 ring-[#8be9fd]'
                    : 'bg-[#111218] border-[#2e303e] text-[#94a3b8] hover:border-[#6272a4] hover:text-[#f8f8f2]'
                }`}
              >
                <div className="font-mono font-bold text-base text-[#f8f8f2]">{item.title}</div>
                <div className="text-xs text-[#8085a2] mt-0.5 font-sans">{item.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Workload Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#ffb86c] uppercase tracking-wider flex items-center gap-2">
              <Cpu size={14} />
              <span>2. Perfil de Carga da Aplicação</span>
            </span>
            <span className="text-xs font-mono text-[#8085a2]">{workload.toUpperCase()}</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { id: 'saas', title: 'SaaS & Web', sub: 'B2B Multi-tenant' },
              { id: 'fintech', title: 'Fintech', sub: 'Transações ACID' },
              { id: 'realtime', title: 'Tempo Real', sub: 'IoT & WebSockets' },
              { id: 'ai', title: 'IA & Dados', sub: 'Pipelines & LLMs' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFx.playHover();
                  setWorkload(item.id as any);
                }}
                className={`py-3.5 px-4 rounded-xl border text-center transition-all cursor-pointer ${
                  workload === item.id
                    ? 'bg-[#ffb86c]/15 border-[#ffb86c] text-[#f8f8f2] shadow-[0_0_20px_rgba(255,184,108,0.2)] ring-1 ring-[#ffb86c]'
                    : 'bg-[#111218] border-[#2e303e] text-[#94a3b8] hover:border-[#6272a4] hover:text-[#f8f8f2]'
                }`}
              >
                <div className="font-mono font-bold text-base text-[#f8f8f2]">{item.title}</div>
                <div className="text-xs text-[#8085a2] mt-0.5 font-sans">{item.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Architecture Blueprint Output */}
        <div className="p-6 md:p-7 rounded-xl bg-[#111218] border border-[#2e303e] space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#2e303e]">
            <div>
              <span className="text-[11px] font-mono text-[#50fa7b] font-bold uppercase tracking-wider block">
                TOPOLOGIA RECOMENDADA
              </span>
              <h3 className="text-lg md:text-xl font-bold font-mono text-[#f8f8f2] mt-0.5">
                {specs.scaleLabel}
              </h3>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#161722] border border-[#2e303e] text-xs font-mono text-[#50fa7b]">
              <ShieldCheck size={15} />
              <span>SLA Alvo: 99.99%</span>
            </div>
          </div>

          {/* 4 Technical Component Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
            
            <div className="p-4 rounded-xl bg-[#161722] border border-[#2e303e] flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#111218] text-[#50fa7b] border border-[#2e303e] shrink-0 mt-0.5">
                <Zap size={18} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#6272a4] uppercase font-bold block">Gateway & Roteamento</span>
                <span className="text-[#f8f8f2] font-semibold text-sm leading-snug">{specs.gateway}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#161722] border border-[#2e303e] flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#111218] text-[#8be9fd] border border-[#2e303e] shrink-0 mt-0.5">
                <Cpu size={18} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#6272a4] uppercase font-bold block">Processamento / Compute</span>
                <span className="text-[#f8f8f2] font-semibold text-sm leading-snug">{specs.compute}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#161722] border border-[#2e303e] flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#111218] text-[#8be9fd] border border-[#2e303e] shrink-0 mt-0.5">
                <Database size={18} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#6272a4] uppercase font-bold block">Banco de Dados & Cache</span>
                <span className="text-[#f8f8f2] font-semibold text-sm leading-snug">{specs.database} + {specs.cache}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#161722] border border-[#2e303e] flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#111218] text-[#ffb86c] border border-[#2e303e] shrink-0 mt-0.5">
                <Server size={18} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#6272a4] uppercase font-bold block">Mensageria & Filas</span>
                <span className="text-[#f8f8f2] font-semibold text-sm leading-snug">{specs.messaging}</span>
              </div>
            </div>

          </div>

          {/* Key Challenge Box */}
          <div className="p-4 rounded-xl bg-[#ffb86c]/10 border border-[#ffb86c]/30 flex items-start gap-3">
            <AlertCircle size={18} className="text-[#ffb86c] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-mono text-[#ffb86c] font-bold block uppercase tracking-wider">
                Ponto de Atenção Arquitetural:
              </span>
              <p className="text-xs text-slate-300 font-sans leading-relaxed mt-1">
                {specs.challenge}
              </p>
            </div>
          </div>

          {/* Pricing Curiosity & CTA Bottom Bar */}
          <div className="pt-4 border-t border-[#2e303e] flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div
              className="cursor-pointer group flex items-center gap-3.5 w-full sm:w-auto"
              onClick={handleScrollToContact}
              title="Clique para destravar o orçamento detalhado"
            >
              <div className="p-3 rounded-xl bg-[#161722] border border-[#ffb86c]/40 text-[#ffb86c] group-hover:scale-105 transition-transform">
                <Lock size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#8085a2] uppercase font-bold block">
                  Estimativa de Infraestrutura Cloud:
                </span>
                <div className="flex items-center gap-2.5 mt-0.5">
                  <span className="text-lg font-bold font-mono text-[#50fa7b] blur-[5px] select-none group-hover:blur-[3px] transition-all">
                    R$ •••••• /mês
                  </span>
                  <span className="text-xs font-mono text-[#ffb86c] font-bold underline decoration-dotted group-hover:text-[#f8f8f2]">
                    Sob Consulta ↗
                  </span>
                </div>
              </div>
            </div>

            <a
              href="#contato"
              onClick={handleScrollToContact}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#8be9fd] text-[#13141c] hover:bg-[#a6edff] font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(139,233,253,0.3)] hover:shadow-[0_0_25px_rgba(139,233,253,0.5)] cursor-pointer no-underline shrink-0"
            >
              <span>SOLICITAR ANÁLISE COMPLETA</span>
              <ArrowRight size={15} />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
