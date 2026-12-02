/**
 * Dados reais extraídos da apresentação oficial do Comitê de Governança — MIDR / DIORF
 * e informações institucionais verificadas (Gov.br, SIOP, Portal da Transparência).
 * Observação: Dados de 2026 até 6 de novembro (conforme slides originais).
 */

window.PRESENTATION_DATA = {
  meta: {
    orgao: "Ministério da Integração e do Desenvolvimento Regional",
    sigla: "MIDR",
    diretoria: "Diretoria de Orçamento e Finanças (DIORF)",
    evento: "Reunião Comitê Governança",
    localData: "Brasília, Novembro de 2025",
    notaCorte: "Obs.: Dados de 2026 até 6 de novembro",
    notaLeitura: "Valores estimados a partir da leitura gráfica das séries oficiais da apresentação DIORF/MIDR."
  },

  chapters: [
    { id: "abertura", label: "Abertura", slideIndex: 0 },
    { id: "acao-2000", label: "Ação 2000", slideIndex: 2 },
    { id: "acao-22bo", label: "Ação 22BO", slideIndex: 3 },
    { id: "acao-00sx", label: "Ação 00SX", slideIndex: 5 },
    { id: "acao-1211", label: "Calha Norte (1211)", slideIndex: 8 },
    { id: "rap-midr", label: "Evolução RAP", slideIndex: 11 },
    { id: "paineis", label: "Painéis & Encerramento", slideIndex: 14 }
  ],

  slides: [
    // SLIDE 1: CAPA
    {
      id: "slide-1",
      type: "cover",
      chapter: "abertura",
      title: "Reunião Comitê Governança",
      subtitle: "Ministério da Integração e do Desenvolvimento Regional",
      dateLocation: "BRASÍLIA, NOVEMBRO DE 2025",
      badge: "Governo do Brasil • Do lado do povo brasileiro",
      contextTitle: "Comitê de Governança — MIDR",
      contextBody: "Apresentação executiva da Diretoria de Orçamento e Finanças (DIORF), vinculada à Secretaria-Executiva do MIDR, consolidando a evolução orçamentária das principais ações ministeriais e dos Restos a Pagar (RAP)."
    },

    // SLIDE 2: DIVISOR DIORF
    {
      id: "slide-2",
      type: "section",
      chapter: "abertura",
      kicker: "Secretaria-Executiva • MIDR",
      title: "DIRETORIA DE ORÇAMENTO E FINANÇAS",
      subtitle: "Planejamento, execução orçamentária, administração financeira e transparência baseada em evidências.",
      highlights: [
        { label: "Escopo", value: "LOA, Créditos & RAP", detail: "Acompanhamento de 2023 a 2026 (até 6/nov)" },
        { label: "Ações-Chave", value: "2000 · 22BO · 00SX · 1211", detail: "Custeio, Defesa Civil, Desenvolvimento Local e Calha Norte" },
        { label: "Transparência", value: "Painéis BI & SIOP", detail: "Subfunção 607 (Irrigação) e Monitoramento PLOA" }
      ],
      contextTitle: "Sobre a DIORF/MIDR",
      contextBody: "A Diretoria de Orçamento e Finanças (DIORF) coordena o ciclo orçamentário, financeiro e contábil do MIDR, promovendo painéis públicos de acompanhamento e governança fiscal."
    },

    // SLIDE 3: AÇÃO 2000
    {
      id: "slide-3",
      type: "chart",
      chapter: "acao-2000",
      tag: "Administração da Unidade",
      title: "Evolução Ação 2000 - Manutenção da Administração Direta",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 120,
      stepScale: 20,
      palette: "classic", // azul, laranja, cinza
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#2563EB", topColor: "#3B82F6", sideColor: "#1D4ED8", values: [83, 78, 97, 120] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [83, 77, 97, 108] },
        { name: "Pago", color: "#64748B", topColor: "#94A3B8", sideColor: "#475569", values: [63, 64, 80, 71] }
      ],
      insights: [
        { label: "Dotação 2026", value: "R$ 120 mi", tone: "blue" },
        { label: "Empenho 2026 (até 6/nov)", value: "90,0%", tone: "orange" },
        { label: "Crescimento 2023–2026", value: "+44,6%", tone: "green" }
      ],
      contextTitle: "O que é a Ação 2000?",
      contextBody: "Ação orçamentária padrão da Administração Pública Federal ('Administração da Unidade'), pertencente ao Programa de Gestão e Manutenção do Poder Executivo. Custeia despesas administrativas e atividades-meio essenciais ao funcionamento do MIDR."
    },

    // SLIDE 4: AÇÃO 22BO - DOTAÇÃO NORMAL
    {
      id: "slide-4",
      type: "chart",
      chapter: "acao-22bo",
      tag: "Defesa Civil • Sedec",
      title: "Evolução Ação 22BO - Ações Emergenciais - Dotação Normal",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 900,
      stepScale: 100,
      palette: "classic",
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#2563EB", topColor: "#3B82F6", sideColor: "#1D4ED8", values: [855, 680, 665, 800] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [850, 665, 660, 670] },
        { name: "Pago", color: "#64748B", topColor: "#94A3B8", sideColor: "#475569", values: [695, 505, 510, 505] }
      ],
      insights: [
        { label: "Dotação Normal 2026", value: "R$ 800 mi", tone: "blue" },
        { label: "Empenho 2023–2025", value: "~99%", tone: "orange" },
        { label: "Pago 2026 (até 6/nov)", value: "R$ 505 mi", tone: "slate" }
      ],
      contextTitle: "Ação 22BO — Resposta a Desastres (Sedec/MIDR)",
      contextBody: "Financia ações de socorro, assistência humanitária e restabelecimento de serviços essenciais em municípios e estados com Situação de Emergência ou Calamidade Pública reconhecida via S2iD, operacionalizada pelo Cartão de Pagamento de Defesa Civil (CPDC)."
    },

    // SLIDE 5: AÇÃO 22BO - DOTAÇÃO EXTRAORDINÁRIA
    {
      id: "slide-5",
      type: "chart",
      chapter: "acao-22bo",
      tag: "Defesa Civil • Créditos Extraordinários",
      title: "Evolução Ação 22BO - Ações Emergenciais - Dot. Extraordinária",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 3100,
      stepScale: 500,
      palette: "classic",
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#2563EB", topColor: "#3B82F6", sideColor: "#1D4ED8", values: [1020, 3050, 920, 1680] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [620, 2500, 900, 1230] },
        { name: "Pago", color: "#64748B", topColor: "#94A3B8", sideColor: "#475569", values: [370, 1380, 440, 550] }
      ],
      insights: [
        { label: "Pico Histórico 2024", value: "R$ 3,05 bi", tone: "blue" },
        { label: "Empenhado 2024", value: "R$ 2,50 bi", tone: "orange" },
        { label: "Dotação 2026", value: "R$ 1,68 bi", tone: "green" }
      ],
      contextTitle: "Créditos Extraordinários em Emergências",
      contextBody: "Recursos abertos via Medida Provisória para resposta rápida a desastres climáticos de grande magnitude — com forte pico em 2024 em decorrência das enchentes severas no Rio Grande do Sul e eventos extremos no país."
    },

    // SLIDE 6: AÇÃO 00SX - TODOS RPs
    {
      id: "slide-6",
      type: "chart",
      chapter: "acao-00sx",
      tag: "Desenvolvimento Regional • PNDR",
      title: "Evolução Ação 00SX - Administração Direta - Todos RPs",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 4500,
      stepScale: 500,
      palette: "midr", // teal, laranja, verde
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [4180, 2220, 3330, 3500] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [4180, 1180, 3080, 2490] },
        { name: "Pago", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [5, 8, 20, 160] }
      ],
      insights: [
        { label: "Dotação 2026", value: "R$ 3,50 bi", tone: "teal" },
        { label: "Empenhado 2026", value: "R$ 2,49 bi", tone: "orange" },
        { label: "Pago no Exercício 2026", value: "R$ 160 mi", tone: "green" }
      ],
      contextTitle: "Ação 00SX — Desenvolvimento Sustentável Local Integrado",
      contextBody: "Apoia projetos produtivos e infraestrutura local (máquinas agrícolas, pavimentação vicinal e cadeias produtivas) via Transferegov nos territórios da PNDR. O pagamento no próprio exercício é reduzido porque convênios de obras e equipamentos são majoritariamente liquidados em Restos a Pagar (RAP)."
    },

    // SLIDE 7: AÇÃO 00SX - RP 2
    {
      id: "slide-7",
      type: "chart",
      chapter: "acao-00sx",
      tag: "Desenvolvimento Regional • RP 2",
      title: "Evolução Ação 00SX - Administração Direta - RP 2",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 1250,
      stepScale: 200,
      palette: "midr",
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [1290, 0, 840, 1200] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [1290, 0, 680, 850] },
        { name: "Pago", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [0, 0, 15, 115] }
      ],
      insights: [
        { label: "Retomada RP 2 (2026)", value: "R$ 1,20 bi", tone: "teal" },
        { label: "Empenho 2026", value: "70,8%", tone: "orange" },
        { label: "Pago 2026", value: "R$ 115 mi", tone: "green" }
      ],
      contextTitle: "Identificador RP 2 — Despesa Discricionária",
      contextBody: "O Resultado Primário 2 (RP 2) corresponde às despesas discricionárias do Poder Executivo, permitindo direcionamento estratégico direto de investimentos regionais pelo ministério."
    },

    // SLIDE 8: AÇÃO 00SX - RPs 6, 7 e 8
    {
      id: "slide-8",
      type: "chart",
      chapter: "acao-00sx",
      tag: "Emendas Parlamentares • RPs 6, 7 e 8",
      title: "Evolução Ação 00SX - Administração Direta - RPs 6, 7 e 8",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 2600,
      stepScale: 500,
      palette: "midr",
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [2520, 2210, 2480, 2300] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [2520, 1170, 2390, 1630] },
        { name: "Pago", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [0, 5, 10, 50] }
      ],
      insights: [
        { label: "Média Anual (23–26)", value: "R$ 2,38 bi", tone: "teal" },
        { label: "Empenho 2025", value: "96,4%", tone: "orange" },
        { label: "Empenho 2026 (até 6/nov)", value: "70,9%", tone: "green" }
      ],
      contextTitle: "RPs 6, 7 e 8 — Emendas Parlamentares",
      contextBody: "Agrupa emendas individuais impositivas (RP 6), emendas de bancada estadual impositivas (RP 7) e emendas de comissão permanente (RP 8), que representam a maior parcela da carteira da Ação 00SX."
    },

    // SLIDE 9: AÇÃO 1211 - CALHA NORTE - TODOS RPs
    {
      id: "slide-9",
      type: "chart",
      chapter: "acao-1211",
      tag: "Programa Calha Norte • Todos RPs",
      title: "Evolução Ação 1211 - Calha Norte - Todos RPs",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 1200,
      stepScale: 200,
      palette: "midr",
      labels: ["2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [655, 1145] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [625, 960] },
        { name: "Pago", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [5, 30] }
      ],
      insights: [
        { label: "Expansão 2025 → 2026", value: "+74,8%", tone: "teal" },
        { label: "Dotação 2026", value: "R$ 1,15 bi", tone: "orange" },
        { label: "Empenhado 2026", value: "R$ 960 mi", tone: "green" }
      ],
      contextTitle: "Transferência do Calha Norte para o MIDR (Jan/2025)",
      contextBody: "A Ação 1211 ('Infraestrutura Básica nos Municípios da Região do Calha Norte') passou à gestão civil do MIDR em janeiro de 2025 — razão pela qual a série inicia em 2025. Atende municípios da Amazônia Legal e faixa de fronteira."
    },

    // SLIDE 10: AÇÃO 1211 - CALHA NORTE - RP 2
    {
      id: "slide-10",
      type: "chart",
      chapter: "acao-1211",
      tag: "Programa Calha Norte • RP 2",
      title: "Evolução Ação 1211 - Calha Norte - RP2",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 500,
      stepScale: 50,
      palette: "midr",
      labels: ["2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [315, 450] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [305, 445] },
        { name: "Pago", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [0, 0] }
      ],
      insights: [
        { label: "Dotação RP 2 (2026)", value: "R$ 450 mi", tone: "teal" },
        { label: "Taxa de Empenho 2026", value: "98,9%", tone: "orange" },
        { label: "Crescimento 2025–2026", value: "+42,9%", tone: "green" }
      ],
      contextTitle: "Execução Discricionária no Calha Norte",
      contextBody: "Quase integralidade da dotação RP 2 empenhada tanto em 2025 (96,8%) quanto em 2026 até novembro (98,9%), viabilizando convênios de pavimentação, escolas e equipamentos sociais na região Norte."
    },

    // SLIDE 11: AÇÃO 1211 - CALHA NORTE - RPs 6, 7 e 8
    {
      id: "slide-11",
      type: "chart",
      chapter: "acao-1211",
      tag: "Programa Calha Norte • RPs 6, 7 e 8",
      title: "Evolução Ação 1211 - Calha Norte - RPs 6, 7 e 8",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Milhões",
      unitPrefix: "R$ ",
      unitSuffix: " mi",
      maxScale: 800,
      stepScale: 100,
      palette: "midr",
      labels: ["2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [340, 695] },
        { name: "Empenhado", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [320, 510] },
        { name: "Pago", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [5, 30] }
      ],
      insights: [
        { label: "Crescimento em Emendas", value: "+104,4%", tone: "teal" },
        { label: "Dotação 2026", value: "R$ 695 mi", tone: "orange" },
        { label: "Empenhado 2026", value: "R$ 510 mi", tone: "green" }
      ],
      contextTitle: "Forte Crescimento de Emendas no Calha Norte",
      contextBody: "A destinação por emendas (RPs 6, 7 e 8) mais que dobrou entre 2025 e 2026, saltando de R$ 340 mi para R$ 695 mi, consolidando o Programa Calha Norte sob a gestão do MIDR/SDR."
    },

    // SLIDE 12: TODO MIDR - EVOLUÇÃO RAP - TODOS RPs
    {
      id: "slide-12",
      type: "chart",
      chapter: "rap-midr",
      tag: "Todo MIDR • Visão Consolidada",
      title: "Todo MIDR — Evolução RAP - RPs 2, 3, 5, 6, 7, 8 e 9",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Bilhões",
      unitPrefix: "R$ ",
      unitSuffix: " bi",
      maxScale: 18,
      stepScale: 2,
      palette: "midr",
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [11.4, 11.7, 9.8, 11.5] },
        { name: "Total RAP Inscrito", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [14.5, 16.9, 15.0, 15.7] },
        { name: "Total Pago (LOA + RAP)", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [5.4, 4.8, 5.6, 4.0] }
      ],
      insights: [
        { label: "Estoque RAP 2026", value: "R$ 15,7 bi", tone: "orange" },
        { label: "LOA + Créditos 2026", value: "R$ 11,5 bi", tone: "teal" },
        { label: "Total Pago (até 6/nov)", value: "R$ 4,0 bi", tone: "green" }
      ],
      contextTitle: "Restos a Pagar (RAP) em Todo o MIDR",
      contextBody: "O estoque de RAP inscrito supera anualmente a própria dotação da LOA, refletindo a natureza plurianual das obras de infraestrutura hídrica, integração regional e transferências voluntárias executadas pelo ministério."
    },

    // SLIDE 13: TODO MIDR - EVOLUÇÃO RAP - RPs 2 e 3
    {
      id: "slide-13",
      type: "chart",
      chapter: "rap-midr",
      tag: "Todo MIDR • RPs 2 e 3",
      title: "Todo MIDR — Evolução RAP - RPs 2 e 3",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Bilhões",
      unitPrefix: "R$ ",
      unitSuffix: " bi",
      maxScale: 10,
      stepScale: 1,
      palette: "midr",
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#0B557A", topColor: "#1172A3", sideColor: "#073C57", values: [8.1, 8.5, 6.0, 7.5] },
        { name: "Total RAP Inscrito", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [7.0, 9.2, 7.7, 7.5] },
        { name: "Total Pago (LOA + RAP)", color: "#15803D", topColor: "#22C55E", sideColor: "#166534", values: [2.8, 3.1, 2.9, 2.1] }
      ],
      insights: [
        { label: "Equilíbrio 2026 (LOA ≈ RAP)", value: "R$ 7,5 bi", tone: "teal" },
        { label: "Média Pago (2023–2025)", value: "R$ 2,93 bi", tone: "green" },
        { label: "Pago 2026 (até 6/nov)", value: "R$ 2,1 bi", tone: "orange" }
      ],
      contextTitle: "Despesas Discricionárias e PAC (RPs 2 e 3)",
      contextBody: "Nas programações discricionárias e do Novo PAC (RPs 2 e 3), observa-se maior equilíbrio entre a dotação anual e o estoque de RAP inscrito, atingindo paridade de R$ 7,5 bi em 2026."
    },

    // SLIDE 14: TODO MIDR - EVOLUÇÃO RAP - RPs 6, 7, 8 e 9
    {
      id: "slide-14",
      type: "chart",
      chapter: "rap-midr",
      tag: "Todo MIDR • RPs 6, 7, 8 e 9",
      title: "Todo MIDR — Evolução RAP - RPs 6, 7, 8 e 9",
      subtitle: "Obs.: Dados de 2026 até 6 de novembro",
      unit: "Bilhões",
      unitPrefix: "R$ ",
      unitSuffix: " bi",
      maxScale: 9,
      stepScale: 1,
      palette: "classic",
      labels: ["2023", "2024", "2025", "2026"],
      series: [
        { name: "Lei + Créditos", color: "#2563EB", topColor: "#3B82F6", sideColor: "#1D4ED8", values: [3.3, 3.2, 3.8, 4.0] },
        { name: "Total RAP Inscrito", color: "#EA580C", topColor: "#F97316", sideColor: "#C2410C", values: [7.5, 7.7, 7.3, 8.2] },
        { name: "Total Pago (LOA + RAP)", color: "#64748B", topColor: "#94A3B8", sideColor: "#475569", values: [2.6, 1.7, 2.7, 1.9] }
      ],
      insights: [
        { label: "RAP Inscrito 2026", value: "R$ 8,2 bi", tone: "orange" },
        { label: "Razão RAP / LOA (2026)", value: "2,05x", tone: "blue" },
        { label: "Total Pago 2026", value: "R$ 1,9 bi", tone: "slate" }
      ],
      contextTitle: "Pressão de Restos a Pagar nas Emendas",
      contextBody: "Nas emendas parlamentares (RPs 6, 7, 8 e 9), o estoque de RAP inscrito (R$ 8,2 bi em 2026) representa mais que o dobro da dotação do exercício (R$ 4,0 bi), exigindo acompanhamento contínuo da DIORF para evitar cancelamentos e acelerar entregas."
    },

    // SLIDE 15: PAINEL IRRIGAÇÃO
    {
      id: "slide-15",
      type: "panel",
      chapter: "paineis",
      panelKind: "irrigacao",
      panelUrl: "https://app.powerbi.com/view?r=eyJrIjoiMzBjMWNkODUtZmVlNi00OTliLTgzMDctMzY4NTFmOTkzZTM4IiwidCI6Ijk2MTFlY2UxLTM0MTQtNGMzNS1hM2YwLTdkMTAwNDI5MGNkNiJ9",
      panelBadge: "SUBFUNÇÃO 607 • POWER BI MIDR",
      tag: "Transparência & Dados Abertos • Subfunção 607",
      title: "Painel Irrigação",
      subtitle: "Monitoramento interativo da Subfunção 607 (Irrigação) — Secretaria-Executiva / DIORF",
      description: "Painel interativo em Microsoft Power BI dedicado ao acompanhamento orçamentário e financeiro da Subfunção 607 (Irrigação), fortalecendo a transparência e a gestão baseada em evidências.",
      features: [
        "Execução orçamentária e financeira da Subfunção 607",
        "Relatórios dinâmicos sob supervisão da SE/DIORF",
        "Tradução acessível dos investimentos públicos para a sociedade"
      ],
      links: [],
      contextTitle: "Painel Subfunção 607 — Irrigação",
      contextBody: "Ferramenta pública de Business Intelligence gerida pela DIORF/MIDR para acompanhar dotações, empenhos e pagamentos em projetos de irrigação e segurança hídrica."
    },

    // SLIDE 16: PAINEL PLOAs
    {
      id: "slide-16",
      type: "panel",
      chapter: "paineis",
      panelKind: "ploas",
      panelUrl: "https://app.powerbi.com/view?r=eyJrIjoiMTIxOTNhOTctNWNiYS00MDlhLTgxNTMtZWU3ZGEwMTgyNWY5IiwidCI6Ijk2MTFlY2UxLTM0MTQtNGMzNS1hM2YwLTdkMTAwNDI5MGNkNiJ9",
      panelBadge: "MIDR - Série de dados PLOAs",
      tag: "Planejamento Orçamentário • MIDR",
      title: "Painel PLOAs",
      subtitle: "Acompanhamento dos Projetos de Lei Orçamentária Anual e série histórica do MIDR",
      description: "Visualização estratégica das propostas orçamentárias (PLOA), comparativos históricos entre exercícios, limites de despesas primárias e projeções de investimento para as ações do MIDR.",
      features: [
        "Série histórica consolidada dos Projetos de Lei Orçamentária Anual",
        "Comparativo entre PLOA, LOA aprovada e Créditos Adicionais",
        "Monitoramento de despesas discricionárias (RP 2/3) e emendas (RP 6/7/8)"
      ],
      links: [],
      contextTitle: "Painel PLOAs — Ciclo Orçamentário",
      contextBody: "Consolida a leitura gerencial dos Projetos de Lei Orçamentária Anual (PLOA) para subsidiar decisões do Comitê de Governança do MIDR."
    },

    // SLIDE 17: ENCERRAMENTO
    {
      id: "slide-17",
      type: "closing",
      chapter: "paineis",
      title: "Muito Obrigado!",
      subtitle: "Diretoria de Orçamento e Finanças (DIORF) • Secretaria-Executiva",
      orgao: "Ministério da Integração e do Desenvolvimento Regional",
      dateLocation: "Brasília — DF",
      contextTitle: "Encerramento",
      contextBody: "Apresentação encerrada. Utilize os controles abaixo para revisar qualquer slide ou abrir a visão geral do Comitê de Governança."
    }
  ]
};
