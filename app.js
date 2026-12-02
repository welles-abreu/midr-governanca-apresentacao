(() => {
  const DATA = window.PRESENTATION_DATA;
  const stage = document.getElementById("stage");
  const progressFill = document.getElementById("progressFill");
  const hudHeader = document.getElementById("hudHeader");
  const hudChapter = document.getElementById("hudChapter");
  const slideCounter = document.getElementById("slideCounter");
  const chapterPills = document.getElementById("chapterPills");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnContext = document.getElementById("btnContext");
  const contextDrawer = document.getElementById("contextDrawer");
  const closeContext = document.getElementById("closeContext");
  const contextTitle = document.getElementById("contextTitle");
  const contextBody = document.getElementById("contextBody");
  const btnOverview = document.getElementById("btnOverview");
  const overviewModal = document.getElementById("overviewModal");
  const closeOverview = document.getElementById("closeOverview");
  const overviewGrid = document.getElementById("overviewGrid");
  const btnFullscreen = document.getElementById("btnFullscreen");
  const tooltip = document.getElementById("chartTooltip");

  let currentIndex = 0;
  let hiddenSeries = new Set();

  // Formatação numérica pt-BR
  function formatBR(val, isBillion) {
    if (isBillion) {
      return val.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }
    return val.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
  }

  // Marca Oficial: MIDR + Governo Federal Brasil União e Reconstrução (SVG vetorial nítido)
  function renderBrandLockup() {
    return `
      <div class="brand-lockup" aria-label="Ministério da Integração e do Desenvolvimento Regional - Governo Federal Brasil União e Reconstrução">
        <div style="text-align:right; line-height:1.18; font-weight:800; font-size:11.5px; letter-spacing:0.06em; color:#0f172a;">
          <div>MINISTÉRIO DA</div>
          <div>INTEGRAÇÃO E DO</div>
          <div>DESENVOLVIMENTO</div>
          <div>REGIONAL</div>
        </div>
        <div style="width:1px; height:52px; background:rgba(15,23,42,0.14);"></div>
        <svg width="176" height="62" viewBox="0 0 220 78" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="110" y="13" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="10.5" letter-spacing="1.6" fill="#0f172a">GOVERNO FEDERAL</text>
          <!-- B -->
          <rect x="14" y="20" width="16" height="38" fill="#00A859"/>
          <path d="M30 20 H38 C45 20 48 24 48 29 C48 34 45 38 38 38 H30 V20Z" fill="#0038A8"/>
          <path d="M30 38 H40 C47 38 50 43 50 48 C50 54 46 58 39 58 H30 V38Z" fill="#E61E2A"/>
          <!-- R -->
          <rect x="54" y="20" width="13" height="38" fill="#FFD100"/>
          <path d="M67 20 H77 C84 20 87 25 87 31 C87 37 83 41 76 41 H67 V20Z" fill="#00A859"/>
          <polygon points="67,41 79,41 90,58 76,58" fill="#0038A8"/>
          <!-- A -->
          <polygon points="105,20 123,58 92,58" fill="#00A859"/>
          <path d="M97 44 A11 11 0 0 1 117 44 L117 58 L97 58 Z" fill="#0038A8"/>
          <!-- S -->
          <path d="M126 29 C126 23 132 19 140 19 C147 19 153 22 154 28 L142 30 C141 27 138 26 136 27 C134 28 134 30 137 32 L146 36 C153 39 156 43 156 49 C156 55 149 59 140 59 C131 59 125 55 124 48 L136 46 C137 50 140 51 143 50 C145 49 145 47 142 45 L133 41 C128 38 126 34 126 29Z" fill="#FFD100"/>
          <rect x="126" y="20" width="14" height="14" rx="7" fill="#00A859" opacity="0.88"/>
          <!-- I -->
          <rect x="160" y="20" width="14" height="38" fill="#FFD100"/>
          <rect x="160" y="20" width="14" height="12" fill="#00A859"/>
          <!-- L -->
          <rect x="178" y="20" width="14" height="38" fill="#FFD100"/>
          <rect x="178" y="45" width="28" height="13" fill="#0038A8"/>
          <rect x="178" y="45" width="14" height="13" fill="#0f172a" opacity="0.85"/>
          <text x="110" y="73" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="9" letter-spacing="1.2" fill="#334155">UNIÃO E RECONSTRUÇÃO</text>
        </svg>
      </div>
    `;
  }

  // Faixa geométrica esquerda presente nos slides internos
  function renderLeftRibbon() {
    return `
      <div class="left-ribbon" aria-hidden="true">
        <svg viewBox="0 0 36 720" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 36,0 36,96" fill="#00A859"/>
          <path d="M0,96 L36,96 L36,245 C36,288 18,314 0,322 Z" fill="#E61E2A"/>
          <rect x="0" y="322" width="36" height="90" fill="#FFD100"/>
          <polygon points="0,322 36,412 0,412" fill="#ffffff"/>
          <polygon points="0,412 36,412 36,522" fill="#00A859"/>
          <polygon points="0,412 36,522 0,522" fill="#ffffff"/>
          <rect x="0" y="522" width="36" height="198" fill="#FFD100"/>
        </svg>
      </div>
    `;
  }

  // Mosaico geométrico animado da Capa (inspirado no painel lateral do PDF)
  function renderCoverMosaic() {
    return `
      <div class="cover-mosaic" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 400 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="720" fill="#0038A8"/>
          <!-- Linha 1 -->
          <path class="mosaic-tile" style="animation-delay:0.05s" d="M0,180 A180,180 0 0,1 180,0 L280,0 L280,180 Z" fill="#00A859"/>
          <polygon class="mosaic-tile" style="animation-delay:0.12s" points="280,180 400,60 400,180" fill="#E61E2A"/>
          <!-- Linha 2 -->
          <path class="mosaic-tile" style="animation-delay:0.18s" d="M0,360 A180,180 0 0,1 180,180 L280,180 L280,360 Z" fill="#E61E2A"/>
          <polygon class="mosaic-tile" style="animation-delay:0.24s" points="280,360 400,240 400,360" fill="#00A859"/>
          <!-- Linha 3 -->
          <path class="mosaic-tile" style="animation-delay:0.30s" d="M0,360 A210,210 0 0,1 210,570 L110,570 A110,110 0 0,0 0,460 Z" fill="#00A859"/>
          <path class="mosaic-tile" style="animation-delay:0.36s" d="M0,515 A55,55 0 0,1 55,570 L0,570 Z" fill="#FFD100"/>
          <path class="mosaic-tile" style="animation-delay:0.42s" d="M280,360 A160,160 0 0,1 400,515 L400,570 L280,570 Z" fill="#FFD100"/>
          <!-- Linha 4 -->
          <path class="mosaic-tile" style="animation-delay:0.48s" d="M0,720 A160,160 0 0,1 160,570 L280,570 L280,720 Z" fill="#E61E2A"/>
          <polygon class="mosaic-tile" style="animation-delay:0.54s" points="280,720 400,600 400,720" fill="#00A859"/>
        </svg>
      </div>
    `;
  }

  // Topo geométrico do Slide 17 (Encerramento)
  function renderClosingCanopy() {
    return `
      <svg class="closing-canopy" viewBox="0 0 1240 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="0" y="0" width="310" height="65" fill="#00A859"/>
        <polygon points="0,65 310,65 0,220" fill="#E61E2A"/>
        <polygon points="390,0 465,0 465,65" fill="#E61E2A"/>
        <polygon points="540,0 620,0 620,65" fill="#00A859"/>
        <path d="M620,65 A110,65 0 0,1 730,0 L930,0 L930,65 Z" fill="#FFD100"/>
        <polygon points="1010,0 1085,0 1085,65" fill="#E61E2A"/>
        <polygon points="1180,0 1240,0 1240,65" fill="#00A859"/>
        <path d="M930,65 L1085,65 L1085,220 C1000,220 930,155 930,65 Z" fill="#E61E2A"/>
        <path d="M1085,65 C1175,65 1240,130 1240,220 L1085,220 Z" fill="#FFD100"/>
        <path d="M165,220 A145,145 0 0,0 310,75 L310,220 Z" fill="#FFD100" opacity="0.95"/>
        <rect x="310" y="65" width="620" height="155" fill="#ffffff"/>
      </svg>
    `;
  }

  // Constrói o gráfico 3D isométrico em SVG para os slides 3–14
  function render3DBarChart(slide) {
    const W = 980;
    const H = 370;
    const padL = 78;
    const padR = 30;
    const padT = 22;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const isBillion = slide.unit === "Bilhões";
    const maxVal = slide.maxScale;
    const step = slide.stepScale;

    // Linhas de grade horizontais
    let gridLines = "";
    for (let v = 0; v <= maxVal; v += step) {
      const y = padT + plotH - (v / maxVal) * plotH;
      const labelTxt = v === 0 ? "R$-" : `R$ ${v.toLocaleString("pt-BR")}`;
      gridLines += `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1" />
        <text x="${padL - 12}" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="600" fill="#64748b">${labelTxt}</text>
      `;
    }

    // Rótulo do eixo Y (Milhões / Bilhões)
    const yAxisLabel = `
      <text transform="translate(18, ${padT + plotH / 2}) rotate(-90)" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#475569">${slide.unit}</text>
    `;

    const groupCount = slide.labels.length;
    const groupW = plotW / groupCount;
    const activeSeriesCount = slide.series.length;
    const barW = Math.min(46, (groupW * 0.64) / activeSeriesCount);
    const barGap = 8;
    const depth = 10; // profundidade isométrica 3D

    let barsSVG = "";
    let xLabelsSVG = "";

    slide.labels.forEach((yearLabel, gIdx) => {
      const groupCenterX = padL + gIdx * groupW + groupW / 2;
      const totalBarsWidth = activeSeriesCount * barW + (activeSeriesCount - 1) * barGap;
      const startX = groupCenterX - totalBarsWidth / 2;

      xLabelsSVG += `
        <text x="${groupCenterX}" y="${H - 12}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#0f172a">${yearLabel}</text>
      `;

      // Hitbox invisível do grupo para facilitar o hover no ano inteiro
      let groupBars = "";
      slide.series.forEach((s, sIdx) => {
        if (hiddenSeries.has(s.name)) return;
        const val = s.values[gIdx];
        const barH = Math.max(val > 0 ? 4 : 0, (val / maxVal) * plotH);
        const x = startX + sIdx * (barW + barGap);
        const y = padT + plotH - barH;
        const delay = (gIdx * 0.09 + sIdx * 0.05).toFixed(2);

        if (barH <= 0) {
          groupBars += `<rect x="${x}" y="${padT + plotH - 2}" width="${barW}" height="2" fill="${s.color}" opacity="0.4"/>`;
          return;
        }

        // Face frontal + topo isométrico + lateral direita isométrica
        groupBars += `
          <g class="bar-3d" style="animation-delay:${delay}s">
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="2" fill="${s.color}" />
            <polygon points="${x},${y} ${x + depth},${y - depth * 0.7} ${x + barW + depth},${y - depth * 0.7} ${x + barW},${y}" fill="${s.topColor}" />
            <polygon points="${x + barW},${y} ${x + barW + depth},${y - depth * 0.7} ${x + barW + depth},${y + barH - depth * 0.7} ${x + barW},${y + barH}" fill="${s.sideColor}" />
          </g>
        `;
      });

      barsSVG += `
        <g class="bar-group" data-group-index="${gIdx}">
          <rect x="${groupCenterX - groupW * 0.42}" y="${padT}" width="${groupW * 0.84}" height="${plotH}" fill="transparent" />
          ${groupBars}
        </g>
      `;
    });

    const legendHTML = slide.series.map((s) => {
      const muted = hiddenSeries.has(s.name) ? "is-muted" : "";
      return `
        <button class="legend-pill ${muted}" data-series-name="${s.name}" type="button">
          <span class="legend-swatch" style="background:${s.color}"></span>
          <span>${s.name}</span>
        </button>
      `;
    }).join("");

    return `
      <div class="chart-canvas-wrap">
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          ${yAxisLabel}
          ${gridLines}
          ${barsSVG}
          ${xLabelsSVG}
        </svg>
        <div class="chart-legend">
          <div class="legend-items">${legendHTML}</div>
          <div class="chart-note">Clique na legenda para filtrar séries • Passe o mouse nas barras para detalhes</div>
        </div>
      </div>
    `;
  }

  // Ilustração animada e clicável para Painel Irrigação e Painel PLOAs
  function renderPanelArt(slide) {
    const url = slide.panelUrl || "#";
    const badge = slide.panelBadge || "";
    if (slide.panelKind === "irrigacao") {
      return `
        <a class="panel-art-card panel-art-link" href="${url}" target="_blank" rel="noopener noreferrer" title="Abrir Painel Irrigação no Power BI">
          <svg width="260" height="260" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="130" cy="130" r="106" stroke="#1351B4" stroke-opacity="0.12" stroke-width="2" stroke-dasharray="6 6"/>
            <circle cx="130" cy="130" r="76" fill="#ffffff" stroke="#00A859" stroke-opacity="0.25" stroke-width="2"/>
            <!-- Regador estilizado -->
            <g transform="translate(65, 72)">
              <path d="M55 24 C55 10 85 10 85 24" stroke="#071D41" stroke-width="5" stroke-linecap="round"/>
              <rect x="35" y="24" width="44" height="44" rx="8" fill="#1351B4"/>
              <path d="M79 44 L112 24 L118 33 L82 58 Z" fill="#0B557A"/>
              <ellipse cx="116" cy="28" rx="5" ry="9" transform="rotate(-30 116 28)" fill="#00A859"/>
              <!-- Gotas animadas -->
              <circle class="water-drop" cx="122" cy="52" r="4" fill="#00A859"/>
              <circle class="water-drop" cx="130" cy="64" r="4" fill="#1351B4"/>
              <circle class="water-drop" cx="114" cy="68" r="3.5" fill="#00A859"/>
            </g>
            <!-- Ondas de água -->
            <path d="M75 190 Q102 180 130 190 T185 190" stroke="#00A859" stroke-width="3.5" stroke-linecap="round" fill="none"/>
            <path d="M90 205 Q110 198 130 205 T170 205" stroke="#1351B4" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.6"/>
          </svg>
          <div class="panel-art-badge" style="color:#0B557A;">
            <span>${badge}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </div>
          <span class="panel-art-hint">Clique para abrir o painel Power BI</span>
        </a>
      `;
    }
    return `
      <a class="panel-art-card panel-art-link" href="${url}" target="_blank" rel="noopener noreferrer" title="Abrir Painel PLOAs no Power BI" style="background:linear-gradient(145deg, #eef4ff 0%, #f8fafc 100%);">
        <svg width="270" height="250" viewBox="0 0 270 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="34" width="214" height="168" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="56" y1="168" x2="220" y2="168" stroke="#071D41" stroke-width="3" stroke-linecap="round"/>
          <line x1="56" y1="60" x2="56" y2="168" stroke="#071D41" stroke-width="3" stroke-linecap="round"/>
          <line x1="56" y1="132" x2="216" y2="132" stroke="#e2e8f0" stroke-dasharray="4 4"/>
          <line x1="56" y1="96" x2="216" y2="96" stroke="#e2e8f0" stroke-dasharray="4 4"/>
          <path class="ploa-line" d="M68 148 C92 78, 122 80, 146 126 C168 164, 192 110, 208 82" stroke="#1351B4" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <circle cx="106" cy="92" r="6" fill="#00A859"/>
          <circle cx="152" cy="136" r="6" fill="#EA580C"/>
          <circle cx="208" cy="82" r="7" fill="#FFD100" stroke="#071D41" stroke-width="2.5"/>
        </svg>
        <div class="panel-art-badge" style="color:#1351B4;">
          <span>${badge}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </div>
        <span class="panel-art-hint">Clique para abrir o painel Power BI</span>
      </a>
    `;
  }

  // Renderiza o slide atual
  function renderSlide(index) {
    currentIndex = Math.max(0, Math.min(index, DATA.slides.length - 1));
    const slide = DATA.slides[currentIndex];
    const isBillion = slide.unit === "Bilhões";

    let html = "";

    if (slide.type === "cover") {
      html = `
        <section class="slide-card">
          <div class="cover-layout">
            <div class="cover-main">
              ${renderBrandLockup()}
              <div class="cover-hero">
                <div class="cover-pill">${slide.badge}</div>
                <h1 class="cover-title">${slide.title}</h1>
                <p class="cover-subtitle">${slide.subtitle} — Apresentação executiva da Diretoria de Orçamento e Finanças (DIORF).</p>
              </div>
              <div class="cover-footer">
                <span class="cover-date">${slide.dateLocation}</span>
                <button class="cta-start" id="btnStartDeck" type="button">
                  <span>Iniciar Apresentação</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            </div>
            ${renderCoverMosaic()}
          </div>
        </section>
      `;
    } else if (slide.type === "section") {
      const kpis = slide.highlights.map((h) => `
        <div class="section-kpi">
          <div class="section-kpi__label">${h.label}</div>
          <div class="section-kpi__value">${h.value}</div>
          <div class="section-kpi__detail">${h.detail}</div>
        </div>
      `).join("");

      html = `
        <section class="slide-card">
          ${renderLeftRibbon()}
          <div class="section-layout">
            <div class="section-kicker">${slide.kicker}</div>
            <h1 class="section-title">${slide.title}</h1>
            <p class="section-subtitle">${slide.subtitle}</p>
            <div class="section-cards">${kpis}</div>
          </div>
        </section>
      `;
    } else if (slide.type === "chart") {
      const insightsHTML = slide.insights.map((ins) => `
        <div class="insight-chip insight-chip--${ins.tone}">
          <div class="insight-chip__label">${ins.label}</div>
          <div class="insight-chip__val">${ins.value}</div>
        </div>
      `).join("");

      html = `
        <section class="slide-card">
          ${renderLeftRibbon()}
          <div class="chart-layout">
            <div class="chart-header">
              <div>
                <span class="chart-tag">${slide.tag}</span>
                <h2 class="chart-title">${slide.title}</h2>
                <p class="chart-subtitle">${slide.subtitle}</p>
              </div>
              <div class="chart-insights">${insightsHTML}</div>
            </div>
            ${render3DBarChart(slide)}
          </div>
        </section>
      `;
    } else if (slide.type === "panel") {
      const featuresHTML = slide.features.map((f) => `<li>${f}</li>`).join("");
      const linksHTML = (slide.links && slide.links.length > 0)
        ? `<div class="panel-links">${slide.links.map((lk, idx) => `
          <a class="panel-link-btn ${idx > 0 ? "panel-link-btn--outline" : ""}" href="${lk.url}" target="_blank" rel="noopener noreferrer">
            <span>${lk.label}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        `).join("")}</div>`
        : "";

      html = `
        <section class="slide-card">
          ${renderLeftRibbon()}
          <div class="panel-layout">
            <div>
              <span class="chart-tag">${slide.tag}</span>
              <h2 class="panel-title">${slide.title}</h2>
              <p class="panel-subtitle">${slide.subtitle}</p>
              <p class="panel-desc">${slide.description}</p>
              <ul class="panel-features">${featuresHTML}</ul>
              ${linksHTML}
            </div>
            ${renderPanelArt(slide)}
          </div>
        </section>
      `;
    } else if (slide.type === "closing") {
      html = `
        <section class="slide-card">
          <div class="closing-layout">
            ${renderClosingCanopy()}
            <div class="closing-center">
              <h1 class="closing-title">${slide.title}</h1>
              <p class="closing-sub">${slide.subtitle}</p>
            </div>
            <div class="closing-footer">
              ${renderBrandLockup()}
            </div>
          </div>
        </section>
      `;
    }

    stage.innerHTML = html;

    // Setas laterais discretas (do 2º ao penúltimo slide: ambas; no último slide: apenas esquerda)
    const card = stage.querySelector(".slide-card");
    if (card && currentIndex > 0) {
      const isLast = currentIndex === DATA.slides.length - 1;
      const prevArrow = document.createElement("button");
      prevArrow.type = "button";
      prevArrow.className = `slide-side-arrow ${isLast ? "slide-side-arrow--prev-closing" : "slide-side-arrow--prev"}`;
      prevArrow.title = "Slide Anterior (←)";
      prevArrow.setAttribute("aria-label", "Slide Anterior");
      prevArrow.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`;
      prevArrow.addEventListener("click", () => renderSlide(currentIndex - 1));
      card.appendChild(prevArrow);

      if (!isLast) {
        const nextArrow = document.createElement("button");
        nextArrow.type = "button";
        nextArrow.className = "slide-side-arrow slide-side-arrow--next";
        nextArrow.title = "Próximo Slide (→)";
        nextArrow.setAttribute("aria-label", "Próximo Slide");
        nextArrow.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
        nextArrow.addEventListener("click", () => renderSlide(currentIndex + 1));
        card.appendChild(nextArrow);
      }
    }

    // Bind botão da capa
    const btnStart = document.getElementById("btnStartDeck");
    if (btnStart) {
      btnStart.addEventListener("click", () => renderSlide(1));
    }

    // Bind interatividade do gráfico (hover tooltip + toggle legenda)
    if (slide.type === "chart") {
      stage.querySelectorAll(".bar-group").forEach((grp) => {
        const gIdx = Number(grp.dataset.groupIndex);
        grp.addEventListener("mousemove", (e) => {
          const year = slide.labels[gIdx];
          const v0 = slide.series[0].values[gIdx];
          const v1 = slide.series[1].values[gIdx];
          const empPct = v0 > 0 ? ((v1 / v0) * 100).toFixed(1).replace(".", ",") + "%" : "—";

          const rows = slide.series.map((s) => {
            const val = s.values[gIdx];
            return `
              <div class="chart-tooltip__row">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="width:8px;height:8px;border-radius:2px;background:${s.topColor};display:inline-block;"></span>
                  ${s.name}
                </span>
                <span class="chart-tooltip__val">${slide.unitPrefix}${formatBR(val, isBillion)}${slide.unitSuffix}</span>
              </div>
            `;
          }).join("");

          tooltip.innerHTML = `
            <div class="chart-tooltip__year">
              <span>Exercício ${year}</span>
              <span style="color:#93c5fd;font-size:11px;">${slide.series[1].name === "Empenhado" ? `Emp: ${empPct}` : ""}</span>
            </div>
            ${rows}
          `;
          tooltip.classList.add("is-visible");
          tooltip.style.left = `${Math.min(window.innerWidth - 225, e.clientX + 16)}px`;
          tooltip.style.top = `${Math.max(14, e.clientY - 24)}px`;
        });

        grp.addEventListener("mouseleave", () => {
          tooltip.classList.remove("is-visible");
        });
      });

      stage.querySelectorAll(".legend-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const name = pill.dataset.seriesName;
          if (hiddenSeries.has(name)) {
            hiddenSeries.delete(name);
          } else if (hiddenSeries.size < slide.series.length - 1) {
            hiddenSeries.add(name);
          }
          renderSlide(currentIndex);
        });
      });
    } else {
      tooltip.classList.remove("is-visible");
    }

    updateHUD(slide);
  }

  function updateHUD(slide) {
    const total = DATA.slides.length;
    progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
    slideCounter.textContent = `${currentIndex + 1} / ${total}`;

    const activeChap = DATA.chapters.find((c) => c.id === slide.chapter);
    hudChapter.textContent = activeChap ? activeChap.label : "MIDR";
    hudHeader.classList.toggle("is-subtle", slide.type === "cover" || slide.type === "closing");

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === total - 1;

    document.querySelectorAll(".chapter-pill").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.chapter === slide.chapter);
    });

    contextTitle.textContent = slide.contextTitle || slide.title;
    contextBody.textContent = slide.contextBody || "";

    document.querySelectorAll(".overview-item").forEach((item, idx) => {
      item.classList.toggle("is-current", idx === currentIndex);
    });
  }

  // Inicializa pílulas de capítulo e grade de visão geral
  function initNavigation() {
    chapterPills.innerHTML = DATA.chapters.map((c) => `
      <button class="chapter-pill" data-chapter="${c.id}" data-slide="${c.slideIndex}" type="button">${c.label}</button>
    `).join("");

    chapterPills.querySelectorAll(".chapter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        renderSlide(Number(pill.dataset.slide));
      });
    });

    overviewGrid.innerHTML = DATA.slides.map((s, idx) => `
      <button class="overview-item" data-idx="${idx}" type="button">
        <div class="overview-item__num">SLIDE ${String(idx + 1).padStart(2, "0")}</div>
        <div class="overview-item__title">${s.title}</div>
      </button>
    `).join("");

    overviewGrid.querySelectorAll(".overview-item").forEach((item) => {
      item.addEventListener("click", () => {
        overviewModal.classList.remove("is-open");
        renderSlide(Number(item.dataset.idx));
      });
    });
  }

  // Controles de eventos
  btnPrev.addEventListener("click", () => renderSlide(currentIndex - 1));
  btnNext.addEventListener("click", () => renderSlide(currentIndex + 1));

  btnContext.addEventListener("click", () => {
    const open = contextDrawer.classList.toggle("is-open");
    btnContext.classList.toggle("is-active", open);
  });

  closeContext.addEventListener("click", () => {
    contextDrawer.classList.remove("is-open");
    btnContext.classList.remove("is-active");
  });

  btnOverview.addEventListener("click", () => {
    overviewModal.classList.add("is-open");
  });

  closeOverview.addEventListener("click", () => {
    overviewModal.classList.remove("is-open");
  });

  overviewModal.addEventListener("click", (e) => {
    if (e.target === overviewModal) overviewModal.classList.remove("is-open");
  });

  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  // Atalhos de teclado
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      renderSlide(currentIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (e.key === "Home") {
      renderSlide(0);
    } else if (e.key === "End") {
      renderSlide(DATA.slides.length - 1);
    } else if (e.key === "o" || e.key === "O") {
      overviewModal.classList.toggle("is-open");
    } else if (e.key === "i" || e.key === "I") {
      const open = contextDrawer.classList.toggle("is-open");
      btnContext.classList.toggle("is-active", open);
    } else if (e.key === "f" || e.key === "F") {
      btnFullscreen.click();
    } else if (e.key === "Escape") {
      overviewModal.classList.remove("is-open");
      contextDrawer.classList.remove("is-open");
      btnContext.classList.remove("is-active");
    }
  });

  // Swipe em telas touch
  let touchStartX = 0;
  stage.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 50) {
      renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  initNavigation();
  renderSlide(0);
})();
