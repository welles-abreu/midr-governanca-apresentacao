# agentes.md — Guia de Arquitetura e Manutenção para Agentes

Este documento orienta agentes de IA e desenvolvedores que venham a manter, atualizar ou expandir a apresentação interativa da **Reunião do Comitê de Governança — MIDR / DIORF**.

## 1. Visão Geral do Projeto
- **Órgão:** Ministério da Integração e do Desenvolvimento Regional (MIDR) — Diretoria de Orçamento e Finanças (DIORF / Secretaria-Executiva).
- **Tecnologia:** HTML5, CSS3 e JavaScript puro (sem dependências de build ou bundler), compatível com GitHub Pages e abertura direta via navegador (`file://` ou HTTP estático).
- **Site Público (GitHub Pages):** `https://welles-abreu.github.io/midr-governanca-apresentacao/`
- **Repositório:** `https://github.com/welles-abreu/midr-governanca-apresentacao`

## 2. Estrutura de Arquivos
- `index.html`: Palco principal da apresentação, HUD superior, dock de capítulos inferior, drawer de contexto institucional e modal de visão geral.
- `styles.css`: Sistema visual baseado na identidade **Governo Federal (União e Reconstrução)** e Gov.br (`#071D41`, `#1351B4`, `#00A859`, `#FFD100`, `#E61E2A`), tipografia (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`) e animações.
- `data.js`: Fonte única de verdade (`window.PRESENTATION_DATA`) com metadados, capítulos e os 17 slides (séries numéricas, insights e textos de contexto).
- `app.js`: Motor de renderização de slides, gráficos 3D isométricos em SVG com tooltip e filtro de séries, artes vetoriais e atalhos de teclado (`←`, `→`, `Espaço`, `O`, `I`, `F`, `Esc`).

## 3. Regras de Conteúdo e Dados
1. **Fidelidade Orçamentária:** Os valores das ações (`2000`, `22BO`, `00SX`, `1211`) e do estoque de **RAP** refletem as séries da apresentação oficial da DIORF/MIDR (com corte de 2026 até 6 de novembro). Nunca invente ou altere números sem fonte oficial.
2. **Painéis Power BI (Slides 15 e 16):**
   - **Slide 15 (Painel Irrigação):** O card visual à direita (`SUBFUNÇÃO 607 • POWER BI MIDR`) aponta diretamente para o relatório Power BI oficial da Subfunção 607. Não adicionar links externos genéricos de portais.
   - **Slide 16 (Painel PLOAs):** O card visual à direita (`MIDR - Série de dados PLOAs`) aponta diretamente para o relatório Power BI oficial da série de PLOAs do MIDR. Não utilizar referências ao SIOP ou Portal da Transparência neste slide.
3. **Identidade Visual:** Manter os SVGs vetoriais da marca **MIDR / Governo Federal Brasil União e Reconstrução**, o mosaico geométrico da capa/encerramento e a faixa lateral esquerda dos slides internos.

## 4. Fluxo de Atualização no GitHub
- Como o repositório está publicado via **GitHub Pages** na branch `main` (raiz `/`), qualquer alteração enviada para `main` em `index.html`, `styles.css`, `data.js` ou `app.js` atualiza automaticamente o site público após o build do Pages.
- Sempre verifique a renderização dos 17 slides (especialmente gráficos 3D, tooltips e links dos painéis) após editar `data.js` ou `app.js`.
