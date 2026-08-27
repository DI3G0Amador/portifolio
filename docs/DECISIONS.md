# 🏛️ Registro de Decisões de Arquitetura (ADRs)

Este documento registra as decisões arquiteturais tomadas durante a construção e evolução do **Projeto Portfólio**, detalhando o contexto, a opção escolhida e suas consequências.

---

## ADR-001: Roteamento Baseado em Arquivos com TanStack Router

- **Status**: Aceito
- **Data**: 2026-08-26
- **Contexto**: Para uma SPA React moderníssima, precisávamos de um roteador robusto com total garantia de tipagem (Type-Safety), prefetching de dados e rotas limpas sem a verbosidade do React Router tradicional.
- **Decisão**: Utilizar o `@tanstack/react-router` com plugin Vite `@tanstack/router-plugin` que gera automaticamente o arquivo `routeTree.gen.ts`.
- **Consequências**:
  - *Prós*: Autocompletar perfeito de rotas e parâmetros no TypeScript; devtools integrados; suporte nativo a rotas filhas e layouts raiz (`__root.tsx`).
  - *Contras*: Necessidade do plugin do Vite gerando `routeTree.gen.ts` continuamente durante o desenvolvimento.

---

## ADR-002: Tema Cyberpunk Neo-Industrial e Efeitos Sonoros Web Audio API

- **Status**: Substituído pelo ADR-005 (Design System Blueprint & Drafting)
- **Data**: 2026-08-26
- **Contexto**: Identidade anterior baseada em verde neon Matrix escuro.
- **Decisão**: Evoluída no ADR-005 para uma estética própria de Engenharia e Arquitetura com prancheta técnica e traços de sistemas.

---

## ADR-003: Integração do TailwindCSS v4 com Vite

- **Status**: Aceito
- **Data**: 2026-08-26
- **Contexto**: A versão v4 do Tailwind CSS introduziu uma engine ultrarrápida compilada diretamente via Vite (`@tailwindcss/vite`).
- **Decisão**: Adotar o `@tailwindcss/vite` e `tailwindcss` v4 combinando-os com variáveis CSS personalizadas no `src/index.css`.
- **Consequências**:
  - *Prós*: Builds mais rápidos e sintaxe CSS moderna simplificada sem necessidade de arquivo `tailwind.config.js` complexo.
  - *Contras*: Requer suporte atualizado nas ferramentas de linting e TypeScript.

---

## ADR-004: Terminal CLI Interativo como Modal Global de Experiência do Usuário

- **Status**: Aceito
- **Data**: 2026-08-26
- **Contexto**: Desenvolvedores e recrutadores técnicos apreciam atalhos de teclado e interfaces estilo linha de comando.
- **Decisão**: Criar um componente de terminal interativo (`InteractiveTerminal.tsx`) montado no layout raiz (`__root.tsx`), que pode ser disparado via botões da UI ou eventos globais (`open-terminal`).
- **Consequências**:
  - *Prós*: Oferece um modo alternativo e divertido de explorar as conquistas técnicas do desenvolvedor.
  - *Contras*: Exige manutenção contínua dos comandos disponíveis para estarem sincronizados com o conteúdo das páginas.

---

## ADR-005: Identidade Visual "Software Architecture Blueprint & Drafting" e Suporte Dual-Theme (Paper & Slate)

- **Status**: Aceito
- **Data**: 2026-08-26
- **Contexto**: Superar a estética genérica de "hacker verde" e criar uma identidade marcante e autêntica de Engenheiro e Arquiteto de Software, inspirada em pranchetas de desenho técnico, transferidores, réguas e diagramas de sistemas.
- **Decisão**: 
  1. Implementar o Tema Claro **"Vintage Drafting Paper"** (fundo papel vegetal/pergaminho técnico com tinta nanquim e acentos azul blueprint e laranja queimado).
  2. Implementar o Tema Escuro **"Industrial Dark Slate"** (fundo cinza grafite industrial com traços ciano esquemático).
  3. Criar o componente **`BlueprintBackground.tsx`** renderizando em Canvas 2D interativo: grade milimetrada, transferidor giratório com cotas de raio, nós de microsserviços interligados (Edge IoT, Broker MQTT, AI Reasoning, DB Multi-Tenant) e carimbo técnico de prancha.
- **Consequências**:
  - *Prós*: Identidade visual exclusiva, profissionalismo superior de arquitetura, excelente contraste e flexibilidade para o usuário escolher o tema de preferência.
  - *Contras*: Exige manutenção de tokens de cor para ambos os modos em todos os componentes.
