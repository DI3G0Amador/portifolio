# 📋 Especificações do Projeto (Specs)

Este documento define os objetivos, o público-alvo, as funcionalidades técnicas, a experiência do usuário (UX) e os critérios de aceitação do **Projeto Portfólio**.

---

## 🎯 Visão do Produto & Objetivo

O **Projeto Portfólio** é uma aplicação web interativa de alto impacto estético e técnico desenvolvida para apresentar a trajetória, conquistas de arquitetura e expertise técnica de **Diego Amador** (Engenheiro e Arquiteto de Software Full Stack com atuação na Romi em sistemas de monitoramento industrial, IoT e IA).

### Objetivos Principais:
1. **Demonstrar Rigor Técnico**: Apresentar casos reais de impacto como a redução de 80% no tempo de resposta em sistemas críticos e migração de Socket.io para MQTT.
2. **Experiência Interativa Imersiva**: Proporcionar ao visitante ferramentas ativas como um **Terminal CLI Cyberpunk com efeitos sonoros** e um **Dimensionador de Arquitetura em Tempo Real**.
3. **Conversão & Conexão**: Facilitar a ponte com recrutadores, diretores de tecnologia, clientes e parceiros via LinkedIn e contato direto.

---

## 🛠️ Especificação de Funcionalidades

### 1. Terminal CLI Interativo (`InteractiveTerminal.tsx`)
- **Gatilho de Abertura**: Botão no Header `>_ CLI Terminal`, atalho na Hero Section ou pelo evento customizado global `open-terminal`.
- **Comandos Suportados**:
  - `help`: Lista os comandos disponíveis.
  - `whoami`: Exibe a introdução profissional e papel na Romi.
  - `architecture`: Mostra detalhes das otimizações de 80% e migração MQTT.
  - `skills`: Exibe a stack tecnológica (React, Node, Go, Supabase, MQTT, etc.).
  - `education`: Exibe informações sobre a pós-graduação na FACUMINAS e graduação na Fatec.
  - `projects`: Lista cases e blueprints desenvolvidos.
  - `contact`: Mostra links de e-mail e LinkedIn.
  - `clear`: Limpa o histórico da tela.
  - `exit`: Fecha a modal do terminal.
- **Feedback Sonoro**: Usa a Web Audio API sintetizada em tempo real para sons de digitação e execução.

### 2. Dimensionador Interativo de Arquitetura (`ArchitectureEstimator.tsx`)
- Permite ao visitante simular parâmetros de infraestrutura:
  - Volume de Requisições por minuto (ex: < 10k, 10k-500k, > 500k req/min)
  - Carga IoT / Telemetria em tempo real (ex: Polling via HTTP vs Streaming via MQTT)
  - Integração de Inteligência Artificial (ex: Sem IA, Chamadas Diretas de API, Pipeline RAG / Embeddings)
- **Saída Calculada**: Exibe um Blueprint recomendado, sugestão de banco de dados, camada de mensageria e estimativa de nível de complexidade.

### 3. Vitrine de Projects & Cases (`ProjectsShowcase.tsx`)
- Cards detalhados com tags técnicas (ex: `IoT`, `MQTT`, `React 19`, `Supabase RLS`, `Multi-Tenant`).
- Exibição visual de métricas de impacto (ex: `15s ➔ 3s`, `80% redução`, `Low-latency MQTT`).

### 4. Background Animado Matrix (`MatrixBackground.tsx`)
- Canvas 2D interativo rodando chuva de caracteres no tema cyberpunk neon.
- Desempenho otimizado para não comprometer a taxa de quadros (FPS) do navegador.

---

## 🎨 Diretrizes de Design & Estética (UX/UI)

- **Estilo**: Cyberpunk / Neo-Industrial Moderno.
- **Paleta de Cores**:
  - Fundo Principal: `#020403` (Preto abissal)
  - Destaques & Neon: `#00ff66` / `#00ff61` (Verde Cyberpunk)
  - Containers e Cards: `#070d09` com bordas `#18291d`
  - Texto: Tons de slate limpos (`#e2e8f0` / `#94a3b8`)
- **Tipografia**: Combinando fontes com serifa/exibição técnica (`font-display`) e fontes monoespaçadas (`font-mono`).

---

## ⚡ Requisitos de Desempenho e SEO

- **Carregamento Inicial**: Tempo de carregamento inferior a 1.5s em redes 4G.
- **SEO**: Meta tags apropriadas, estrutura semântica HTML (`<h1>`, `<section>`, `<main>`), alt textos e links acessíveis.
- **Acessibilidade**: Navegação por teclado suportada no terminal CLI e nas rotas da aplicação.
