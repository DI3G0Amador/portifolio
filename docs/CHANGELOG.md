# 📝 Histórico de Alterações (Changelog)

Todas as alterações notáveis, novas funcionalidades, correções de bugs e refatorações realizadas no **Projeto Portfólio** serão documentadas neste arquivo.

---

## [0.2.0] - 2026-08-26

### ✨ Nova Feature: Barra Animada Fixa no Topo (Top Marquee)
- **TopMarquee**: Criado o componente [`src/components/TopMarquee.tsx`](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/TopMarquee.tsx) posicionado fixo no topo (`top: 0`, altura 30px) inspirado no layout de Ruben Marcus.
- **Header**: O [`src/components/Header.tsx`](file:///home/diegoamador/Projetos/Projeto_Portifolio/src/components/Header.tsx) agora se posiciona logo abaixo da barra (`top: 30px`), com efeito de desfoque e borda neon esmeralda.
- **HeroSection**: Removido o ticker antigo do meio da página para evitar redundância.
- **Animação Infinita Contínua**: Transição CSS suave em loop infinito com pausa automática no hover.

---

## [0.1.0] - 2026-08-26


### 🚀 Inicialização da Estrutura de Specs e Mapeamento
- **Documentação & Specs**: Criada a pasta `docs/` contendo a central de especificações e controle do projeto:
  - `docs/README.md`: Central de navegação pela documentação.
  - `docs/PROJECT_MAP.md`: Mapeamento minucioso da árvore de diretórios, componentes React, rotas TanStack Router e utilitários de som.
  - `docs/SPECS.md`: Especificações de funcionalidades (Terminal CLI, Dimensionador de Arquitetura, Projects Showcase, Matrix Canvas e Requisitos UX/UI).
  - `docs/DECISIONS.md`: Registro de Decisões de Arquitetura (ADRs 001 a 004).
  - `docs/CHANGELOG.md`: Registro de alterações e histórico de evolução do software.
- **Mapeamento Pró-Desenvolvimento**: Projeto 100% mapeado e pronto para início de edições e implementação de novas funcionalidades.
