(() => {
  // 1. Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Bilingual (EN / ZH) dictionary
  const I18N = {
    en: {
      htmlLang: "en",
      pageTitle: "RipCurrent AI — Applied AI Research & Domain Deployment Advisory",
      metaDesc:
        "RipCurrent AI is an independent applied AI research and domain deployment consultancy founded by Anchen Sun, Ph.D., focused on management science & corporate analytics, environmental sensing, speech, and biomedical machine learning.",
      "nav.practice": "Practice",
      "nav.research": "Research",
      "nav.principal": "Principal",
      "nav.contact": "Contact",
      "hero.eyebrow": "Applied AI Research & Domain Deployment",
      "hero.title": "Domain-grounded AI,<br />from research to <em>real-world use</em>.",
      "hero.subtitle":
        "RipCurrent AI is an independent advisory practice helping academic groups, domain startups, and industry teams turn peer-reviewed machine learning into practical, deployable vertical applications—across management science & corporate analytics, environmental sensing, speech, and biomedical data.",
      "hero.ctaPrimary": "Start a conversation",
      "hero.ctaSecondary": "Practice areas",
      "collab.label": "Academic collaborators from",
      "collab.b1Inst": "SJTU",
      "collab.b1Unit": "Antai",
      "collab.b2Inst": "Yale",
      "collab.b2Unit": "SoA",
      "collab.b3Inst": "Stanford",
      "collab.b3Unit": "MS&E",
      "collab.b4Inst": "U of Miami",
      "collab.b4Unit": "CoE",
      "collab.footnote":
        "Independent research collaborations with individual scholars; no institutional affiliation or endorsement is implied.",
      "practice.label": "Practice Areas",
      "practice.c1Tag": "01 · Management & Governance",
      "practice.c1Title": "AI for Management Science & Corporate Analytics",
      "practice.c1Body":
        "Corporate disclosure and ESG analytics, strategic management and operations decision modeling, market and stakeholder text mining, and knowledge-driven intelligence—grounded in peer-reviewed management research and practical deployment.",
      "practice.c2Tag": "02 · Natural & Built Environment",
      "practice.c2Title": "Coastal, Climate & Sustainability AI",
      "practice.c2Body":
        "Computer vision for nearshore and UAV environmental monitoring, physical and catastrophe risk modeling, and structured data mining for LEED certification and built-environment sustainability analytics.",
      "practice.c3Tag": "03 · Life Sciences & Behavioral Data",
      "practice.c3Title": "Biomedical, Speech & Multimodal ML",
      "practice.c3Body":
        "Applied deep learning for genomics and clinical prognosis, automated speech transcription and speaker analytics in noisy real-world environments, and domain-specific multimodal data pipelines.",
      "practice.c4Tag": "04 · Advisory & Prototyping",
      "practice.c4Title": "Research Strategy & Vertical Deployment",
      "practice.c4Body":
        "Scoping tractable ML problems, designing statistically sound empirical studies, and building clean vertical software prototypes using open-source and off-the-shelf models for small-to-midsize technical and research teams.",
      "research.label": "Selected Research Foundation",
      "research.intro":
        "Our methodology draws on peer-reviewed academic work spanning management analytics, computer vision, risk software, computational biology, speech technology, and sustainability disclosure.",
      "research.p1":
        "Nearshore computer vision & manifold learning—the research origin behind the RipCurrent AI name.",
      "research.p2":
        "Cross-sector hybrid NLP & LLM analytics across 7,858 global corporate sustainability reports spanning five major smart-service industries.",
      "research.p3":
        "End-to-end audio classification & ASR pipeline validated against human experts and scaled across 1,592+ hours of classroom recordings.",
      "research.p4":
        "Longitudinal built-environment data mining introducing firm-level green building impact metrics.",
      "research.p5":
        "Representation learning for high-dimensional biomedical transcriptomics and survival modeling.",
      "research.p6":
        "Production-grade catastrophe risk software engineering for public insurance loss projection.",
      "research.p7":
        "Data-mining methods and strategic modeling analyzing longitudinal evolutionary trends in corporate ESG reporting.",
      "principal.label": "Principal",
      "principal.name": "Anchen Sun, Ph.D.",
      "principal.role": "Founder & Principal",
      "principal.loc": "Sunnyvale, California",
      "principal.linkHome": "Homepage ↗",
      "principal.linkScholar": "Google Scholar ↗",
      "principal.bio1":
        "Anchen Sun holds a Ph.D. and M.S. in Electrical and Computer Engineering and a B.S. in Marine Science and Computer Science (Minor in Mathematics) from the University of Miami. His academic portfolio encompasses 28 peer-reviewed papers, preprints, and conference presentations spanning management analytics, environmental computer vision, bioinformatics, computational psychology, and catastrophe risk modeling.",
      "principal.bio2":
        "Recognitions include the Eliahu I. and Joyce Jury Award for Best ECE Graduate (2024), Finalist in the EPIC 2025 Pitch and Innovation Challenge, the CogSci 2025 Disciplinary Diversity & Integration Award, and a University of Miami Frost IDSC Fellowship.",
      "principal.cred1": "Ph.D. ECE · Univ. of Miami",
      "principal.cred2": "B.S. Marine Science & CS",
      "principal.cred3": "28 Publications · 230+ Citations",
      "contact.label": "Contact",
      "contact.lead":
        "For domain-focused AI research advisory, prototyping, or technical collaboration inquiries:",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.notice":
        "<strong>Independence &amp; Scope Notice:</strong> RipCurrent AI is an independent advisory practice founded and operated by Anchen Sun in a personal capacity, strictly separate from his full-time employment in software engineering. Practice areas are limited to non-conflicting domain-vertical applied machine learning (management science &amp; corporate analytics, environmental sensing, sustainability data, biomedical, and speech analytics) and explicitly exclude cloud infrastructure, large-scale model serving, automated testing or qualification platforms, and general-purpose AI agent tooling. RipCurrent AI is not affiliated with, sponsored by, or endorsed by any current or former employer or academic institution, and uses no proprietary third-party resources or non-public information."
    },
    zh: {
      htmlLang: "zh-CN",
      pageTitle: "RipCurrent AI — 应用 AI 研究与垂直领域落地咨询",
      metaDesc:
        "RipCurrent AI 是由孙安辰博士创立的独立应用 AI 研究与垂直领域落地咨询机构，专注管理科学与企业分析、环境感知、建成环境与可持续发展、生物医学及语音领域的机器学习研究与原型部署。",
      "nav.practice": "业务领域",
      "nav.research": "研究基础",
      "nav.principal": "首席顾问",
      "nav.contact": "联系合作",
      "hero.eyebrow": "应用 AI 研究与垂直领域落地",
      "hero.title": "植根专业领域，<br />让 AI 从研究走向<em>真实应用</em>。",
      "hero.subtitle":
        "RipCurrent AI 是一家独立运营的应用 AI 咨询机构，协助科研团队、垂直领域初创企业与行业团队，将经同行评议的机器学习方法转化为务实、可部署的专业应用——聚焦管理科学与企业分析、海岸与环境感知、语音及生物医学等领域。",
      "hero.ctaPrimary": "联系洽谈",
      "hero.ctaSecondary": "了解业务领域",
      "collab.label": "学术合作伙伴来自",
      "collab.b1Inst": "上海交通大学",
      "collab.b1Unit": "安泰 Antai",
      "collab.b2Inst": "耶鲁大学",
      "collab.b2Unit": "SoA",
      "collab.b3Inst": "斯坦福大学",
      "collab.b3Unit": "MS&E",
      "collab.b4Inst": "迈阿密大学",
      "collab.b4Unit": "CoE",
      "collab.footnote":
        "仅指与上述院系学者的独立学术合作，不代表任何高校或院系的隶属、赞助或背书关系。",
      "practice.label": "业务领域",
      "practice.c1Tag": "01 · 管理科学与公司治理",
      "practice.c1Title": "管理科学、公司治理与企业分析 AI",
      "practice.c1Body":
        "提供企业 ESG 与信息披露分析、战略与运营决策建模、市场与利益相关方文本挖掘及知识驱动的智能分析落地，将管理学实证研究转化为可复用的分析框架与决策工具。",
      "practice.c2Tag": "02 · 自然与建成环境",
      "practice.c2Title": "海岸、气候与可持续发展 AI",
      "practice.c2Body":
        "面向近岸与无人机环境监测的计算机视觉、物理与巨灾风险建模，以及针对 LEED 绿色建筑认证与建成环境可持续发展分析的结构化数据挖掘。",
      "practice.c3Tag": "03 · 生命科学与行为数据",
      "practice.c3Title": "生物医学、语音与多模态机器学习",
      "practice.c3Body":
        "面向基因组学与临床预后的应用深度学习、真实噪声环境下的自动语音转写与说话人分析，以及针对特定领域的多模态数据处理流水线。",
      "practice.c4Tag": "04 · 咨询与原型开发",
      "practice.c4Title": "研究策略与垂直应用部署",
      "practice.c4Body":
        "协助中小规模技术与研究团队界定切实可解的机器学习问题、设计严谨的统计实证研究方案，并依托开源与成熟现成模型，构建结构清晰的垂直应用软件原型。",
      "research.label": "代表性研究基础",
      "research.intro":
        "我们的方法论植根于多项经同行评议的学术研究，涵盖管理分析与公司治理、计算机视觉、风险建模软件、计算生物学、语音技术与可持续发展信息披露等领域。",
      "research.p1":
        "基于近岸无人机视频的离岸流检测与球面流形学习——也是 RipCurrent AI 品牌名称的学术渊源。",
      "research.p2":
        "结合自然语言处理与大语言模型，对覆盖五大智慧服务行业的 7,858 份全球企业可持续发展报告开展跨行业演化分析。",
      "research.p3":
        "端到端音频分类与自动语音识别（ASR）流程，经人工专家验证，并规模化应用于超过 1,592 小时的真实课堂录音。",
      "research.p4":
        "建成环境领域的纵向数据挖掘，分析领先建筑事务所 2000–2023 年的 LEED 认证实践，并提出企业层面的绿色建筑影响指标。",
      "research.p5":
        "面向高维生物医学转录组学的表征学习与癌症生存预后建模。",
      "research.p6":
        "服务于公共保险损失预测的巨灾风险软件工程，构建可实际投产的飓风损失评估系统。",
      "research.p7":
        "面向企业 ESG 报告长期演化趋势的数据挖掘方法与战略分析模型研究。",
      "principal.label": "首席顾问",
      "principal.name": "孙安辰博士",
      "principal.role": "创始人兼首席顾问",
      "principal.loc": "美国加州桑尼维尔",
      "principal.linkHome": "个人学术主页 ↗",
      "principal.linkScholar": "Google Scholar ↗",
      "principal.bio1":
        "孙安辰获迈阿密大学电气与计算机工程博士与硕士学位，以及海洋科学与计算机科学双专业学士学位（辅修数学）。其学术成果涵盖同行评议论文、预印本及会议报告共 28 项，研究方向跨越管理科学与企业分析、环境计算机视觉、生物信息学、计算心理学与巨灾风险建模。",
      "principal.bio2":
        "曾获多项学术与创新荣誉，包括 2024 年迈阿密大学电气与计算机工程系最佳研究生奖（Eliahu I. and Joyce Jury Award）、EPIC 2025 路演与创新挑战赛决赛入围、CogSci 2025 学科多样性与融合奖，以及迈阿密大学 Frost 数据科学与计算研究所研究奖学金（IDSC Fellowship）。",
      "principal.cred1": "迈阿密大学 ECE 博士",
      "principal.cred2": "海洋科学与计算机双专业",
      "principal.cred3": "28 项学术成果 · 230+ 次引用",
      "contact.label": "联系合作",
      "contact.lead":
        "如需垂直领域 AI 研究咨询、原型开发或技术合作，欢迎通过邮件联系：",
      "contact.copy": "复制",
      "contact.copied": "已复制",
      "contact.notice":
        "<strong>独立性与业务范围声明：</strong>RipCurrent AI 系孙安辰以个人身份独立创立并运营的咨询机构，与其全职软件工程工作完全分离。业务范围严格限定于无利益冲突的垂直领域应用机器学习研究与咨询（包括管理科学与企业数据分析、环境感知、可持续发展数据、生物医学及语音数据），明确排除云基础设施、大规模模型推理服务、自动化测试或资质认证平台，以及通用 AI Agent 工具链。本机构与任何现任或前任雇主及合作高校均无隶属、赞助或背书关系，亦不使用任何第三方专有资源或非公开信息。"
    }
  };

  const root = document.documentElement;
  let currentLang = "en";

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    currentLang = lang in I18N ? lang : "en";
    root.setAttribute("lang", dict.htmlLang);
    document.title = dict.pageTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", dict.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-choice") === currentLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    localStorage.setItem("ripcurrent-lang", currentLang);
  }

  // URL param (?lang=zh or ?lang=en) takes priority, then saved localStorage, else default en
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const savedLang = localStorage.getItem("ripcurrent-lang");
  const initialLang =
    urlLang === "zh" || urlLang === "en"
      ? urlLang
      : savedLang === "zh" || savedLang === "en"
      ? savedLang
      : "en";
  applyLanguage(initialLang);

  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang-choice");
      if (next && next !== currentLang) {
        applyLanguage(next);
      }
    });
  });

  // 3. Light / Dark theme toggle (default dark)
  const savedTheme = localStorage.getItem("ripcurrent-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("ripcurrent-theme", next);
    });
  }

  // 4. Copy email button (bilingual feedback)
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "contact@ripcurrentai.com";
      const dict = I18N[currentLang] || I18N.en;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = dict["contact.copied"];
        setTimeout(() => {
          copyBtn.textContent = (I18N[currentLang] || I18N.en)["contact.copy"];
        }, 1800);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  // 5. Subtle minimalist rip-current streamline canvas
  const canvas = document.getElementById("current-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const NUM_LINES = 18;
  let phase = 0;

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const styles = getComputedStyle(root);
    const lineColor = styles.getPropertyValue("--canvas-line").trim();
    const coreColor = styles.getPropertyValue("--canvas-core").trim();

    const channelX = width * 0.74;
    const channelWidth = Math.max(120, width * 0.14);

    for (let i = 0; i < NUM_LINES; i++) {
      const ratio = i / (NUM_LINES - 1);
      const baseY = height * (0.06 + ratio * 0.88);
      const distFromCore = Math.abs(ratio - 0.38);
      const isCore = distFromCore < 0.14;

      ctx.beginPath();
      ctx.strokeStyle = isCore ? coreColor : lineColor;
      ctx.lineWidth = isCore ? 1.25 : 0.85;

      const steps = 64;
      for (let s = 0; s <= steps; s++) {
        const x = (s / steps) * width;
        const dx = (x - channelX) / channelWidth;
        const pinch = Math.exp(-dx * dx);
        const pull = (height * 0.38 - baseY) * 0.34 * pinch;
        const wave =
          Math.sin(x * 0.0045 + phase + i * 0.42) * (10 + 8 * (1 - pinch)) +
          Math.cos(x * 0.0022 - phase * 0.65 + i * 0.2) * 5;
        const y = baseY + pull + wave;

        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  if (reducedMotion) {
    drawFrame();
  } else {
    function loop() {
      phase += 0.0045;
      drawFrame();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
