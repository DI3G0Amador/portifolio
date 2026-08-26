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

- **Status**: Aceito
- **Data**: 2026-08-26
- **Contexto**: Portfólios tradicionais de software costumam ser genéricos e pouco memoráveis. Queríamos criar um impacto imediato que refletisse alta competência em engenharia e IoT industrial.
- **Decisão**: Adoptar uma identidade estêtica Cyberpunk Dark com acentos `#00ff66` e integrar um sintetizador Web Audio API puro (`src/utils/audio.ts`) sem dependências externas pesadas.
- **Consequências**:
  - *Prós*: Experiência de usuário altamente engajante e interativa; zero bibliotecas pesadas de áudio instaladas.
  - *Contras*: É necessário tratar navegadores que bloqueiam áudio automático antes do primeiro clique do usuário.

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
