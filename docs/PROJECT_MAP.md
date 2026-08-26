# 🗺️ Mapeamento Completo do Projeto (Project Map)

Este documento descreve detalhadamente a estrutura de arquivos, a organização de componentes, o sistema de rotas, as dependências e o fluxo de dados do **Projeto Portfólio**.

---

## 🧰 Stack Tecnológica e Ferramental

- **Core & Runtime**: React 19, TypeScript 6, Vite 8
- **Roteamento**: TanStack React Router (`@tanstack/react-router`) com geração automática de rotas (`routeTree.gen.ts`) e DevTools
- **Gerenciamento de Estado de Dados**: TanStack React Query (`@tanstack/react-query`)
- **Estilização**: TailwindCSS v4 (`@tailwindcss/vite`), CSS Vanilla customizado com variáveis e animações Cyberpunk/Matrix (`src/index.css`)
- **Ícones**: Lucide React (`lucide-react`) + Ícones SVG customizados (`Icons.tsx`)
- **Sintetizador de Áudio**: Web Audio API nativo (`src/utils/audio.ts`)
- **Qualidade de Código & Linting**: Oxlint (`oxlint`)

---

## 📂 Árvore de Diretórios e Arquivos

```
Projeto_Portifolio/
├── docs/                       # Central de especificações, decisões e mapeamento
│   ├── README.md               # Índice da documentação
│   ├── PROJECT_MAP.md          # Mapeamento completo da estrutura de código (este arquivo)
│   ├── SPECS.md                # Requisitos e especificações das funcionalidades
│   ├── DECISIONS.md            # Registros de decisões de arquitetura (ADRs)
│   └── CHANGELOG.md            # Histórico de alterações do projeto
├── public/                     # Recursos estáticos servidos diretamente (favicons, manifestos, assets públicos)
├── src/                        # Código fonte da aplicação React
│   ├── assets/                 # Imagens, vetores e mídias estáticas do projeto
│   ├── components/             # Componentes reutilizáveis e seções da interface
│   │   ├── ArchitectureEstimator.tsx  # Calculadora interativa de estimativa de dimensionamento/custos de arquitetura
│   │   ├── ContactSection.tsx         # Seção de contato com links para e-mail e LinkedIn
│   │   ├── Header.tsx                 # Barra de navegação fixa com gatilho para o terminal CLI
│   │   ├── HeroSection.tsx            # Seção principal de introdução com efeito Typewriter e atalho do terminal
│   │   ├── Icons.tsx                  # Componentes de ícone adicionais (ex: LinkedinIcon)
│   │   ├── InteractiveTerminal.tsx    # Modal/Drawer interativo de terminal CLI com sintetizador de som
│   │   ├── MatrixBackground.tsx       # Canvas interativo com efeito de chuva de código Matrix
│   │   ├── ProjectsShowcase.tsx       # Vitrine de projetos de arquitetura, IoT e casos de uso com métricas
│   │   ├── SkillsMatrix.tsx           # Matriz visual de competências técnicas (Frontend, Backend, IoT, AI, DevOps)
│   │   └── TypewriterText.tsx         # Componente utilitário para animação de digitação de texto
│   ├── routes/                 # Rotas da aplicação (TanStack Router - File-based)
│   │   ├── __root.tsx          # Rota Raiz (Layout Shell: Header + Outlet + Terminal + Footer + DevTools)
│   │   ├── index.tsx           # Rota '/' (Home - Apresentação, Serviços, Cases, Estimador, Matriz e Contato)
│   │   └── sobre.tsx           # Rota '/sobre' (Página estendida de Perfil Profissional, Impacto Técnico e Mentoria)
│   ├── utils/                  # Utilitários e helpers de suporte
│   │   └── audio.ts            # Gerenciador de efeitos sonoros com Web Audio API (`soundFx`)
│   ├── App.css                 # Estilos específicos legados/auxiliares do App
│   ├── App.tsx                 # Componente App auxiliar
│   ├── index.css               # Design System principal: variáveis de cor, fontes, estilos cyberpunk e Tailwind
│   ├── main.tsx                # Ponto de entrada do React e inicialização do TanStack Router
│   └── routeTree.gen.ts        # Árvore de rotas gerada automaticamente pelo plugin do TanStack Router
├── .gitignore                  # Regras de exclusão do Git
├── .oxlintrc.json              # Configurações do linter Oxlint
├── index.html                  # Template HTML base da aplicação SPA
├── package.json                # Gerenciador de dependências e scripts (`dev`, `build`, `lint`, `preview`)
├── pnpm-lock.yaml              # Lockfile de dependências do pnpm
├── tsconfig.app.json           # Configuração TypeScript para código React/Browser
├── tsconfig.json               # Configuração TypeScript raiz
├── tsconfig.node.json          # Configuração TypeScript para scripts Node/Vite
└── vite.config.ts              # Configurações de build do Vite e plugins
```

---

## 🔍 Detalhamento dos Módulos Principais

### 1. Rotas e Roteamento (`src/routes/`)
- **[__root.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/routes/__root.tsx)**: Contém o layout master do site. Gerencia o estado global de abertura do `InteractiveTerminal` (escutando o evento `open-terminal`), dispara a animação de revela de texto com `IntersectionObserver`, renderiza o `<Header>`, o `<Outlet />`, o modal do terminal e o `<footer />`.
- **[index.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/routes/index.tsx)**: Rota raiz `/`. Apresenta a experiência principal em scroll contínuo:
  1. `<HeroSection>` (Apresentação & CTA Terminal)
  2. `01 / Sobre o trabalho` (Resumo de impacto técnico & métricas Romi)
  3. `02 / Especialidades` (Arquitetura, IoT & IA)
  4. `<ProjectsShowcase>` (Cases de Reengenharia, MQTT e Multi-tenant)
  5. `<ArchitectureEstimator>` (Dimensionador e estimador interativo de infraestrutura)
  6. `<SkillsMatrix>` (Competências técnicas detalhadas)
  7. `06 / Método de Trabalho` (Entender ➔ Desenhar ➔ Construir & Guiar)
  8. `<ContactSection>` (Call to action para contato)
- **[sobre.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/routes/sobre.tsx)**: Rota `/sobre`. Página dedicada com perfil aprofundado, detalhamento das soluções de IoT/IA na Romi, pós-graduação e links diretos de contato.

### 2. Componentes da Interface (`src/components/`)
- **[InteractiveTerminal.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/InteractiveTerminal.tsx)**: Modal estilo janela de terminal CLI (Cyberpunk / Neo-Industrial) que aceita comandos como `help`, `whoami`, `architecture`, `skills`, `education`, `projects`, `contact`, `clear`, `exit`. Toca efeitos de áudio em tempo real ao digitar ou executar comandos.
- **[ArchitectureEstimator.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/ArchitectureEstimator.tsx)**: Calculadora dinâmica onde o usuário seleciona volumetria de requisições, requisitos de throughput IoT e modelo de IA para obter um blueprint de arquitetura recomendado com estimativa de complexidade e custo.
- **[ProjectsShowcase.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/ProjectsShowcase.tsx)**: Exibe os principais projetos/blueprints (ex: Otimização de Carga Romi, Pipeline MQTT Industrial, SaaS Multi-Tenant RLS).
- **[SkillsMatrix.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/SkillsMatrix.tsx)**: Organiza as competências técnicas por pilares (Arquitetura, Backend, Frontend/PWA, IoT/Edge, Cloud/IA).
- **[HeroSection.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/HeroSection.tsx)**: Seção inicial de autoimpacto com botão interativo para abrir o terminal CLI e atalhos de navegação.
- **[MatrixBackground.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/MatrixBackground.tsx)**: Canvas HTML5 com animação de chuva de caracteres verdes estilo Matrix para background estético.
- **[TypewriterText.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/TypewriterText.tsx)**: Efeito visual de digitação em caractere por caractere.
- **[Header.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/Header.tsx)**: Cabeçalho fixo com logo, links de rotas (`/` e `/sobre`), botão `>_ CLI Terminal` e atalhos rápidos.
- **[ContactSection.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/ContactSection.tsx)**: Seção final para captação de oportunidades e contatos diretos.
- **[Icons.tsx](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/Icons.tsx)**: Componentes SVG customizados.

### 3. Utilitários & Efeitos (`src/utils/`)
- **[audio.ts](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/utils/audio.ts)**: Sintetizador nativo Web Audio API (`SoundFX`) que gera tons senoidais, triangulares e dente-de-serra para efeitos de feedback tátil e sonoro (`playKeypress`, `playHover`, `playExecute`).

---

## 🎨 Sistema de Design e Estilização (`src/index.css`)

O projeto utiliza um tema **Cyberpunk Industrial Neo-Verde** baseado em uma paleta escura com acentos verde neon/esmeralda:
- `--bg-dark: #020403` (Fundo principal ultra-escuro)
- `--card-bg: #070d09` (Fundo dos cards e contêineres)
- `--accent-green: #00ff66` (Verde neon para destaques de código e métricas)
- `--border-color: #18291d` (Bordas sutis esverdeadas)
- Tipografia com fontes monospace e sem serifa para transmitir rigor técnico de engenharia.
