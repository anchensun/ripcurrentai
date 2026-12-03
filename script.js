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
        "RipCurrent AI is an independent applied AI research and domain deployment consultancy founded by Anchen Sun, Ph.D., focused on environmental, scientific, biomedical, and built-environment machine learning.",
      "nav.practice": "Practice",
      "nav.research": "Research",
      "nav.principal": "Principal",
      "nav.contact": "Contact",
      "hero.eyebrow": "Applied AI Research & Domain Deployment",
      "hero.title": "Domain-grounded AI,<br />from research to <em>real-world use</em>.",
      "hero.subtitle":
        "RipCurrent AI is an independent advisory practice helping scientific groups, domain startups, and industry teams turn peer-reviewed machine learning into practical, deployable vertical applications—across coastal & environmental sensing, sustainability analytics, speech, and biomedical data.",
      "hero.ctaPrimary": "Start a conversation",
      "hero.ctaSecondary": "Practice areas",
      "practice.label": "Practice Areas",
      "practice.c1Tag": "01 · Environment & Built World",
      "practice.c1Title": "Coastal, Climate & Sustainability AI",
      "practice.c1Body":
        "Computer vision for nearshore and UAV environmental monitoring, physical and catastrophe risk modeling, and structured data mining for corporate sustainability, LEED, and built-environment analytics.",
      "practice.c2Tag": "02 · Science & Human Data",
      "practice.c2Title": "Biomedical, Speech & Multimodal ML",
      "practice.c2Body":
        "Applied deep learning for genomics and clinical prognosis, automated speech transcription and speaker analytics in noisy real-world environments, and domain-specific multimodal data pipelines.",
      "practice.c3Tag": "03 · Advisory & Prototyping",
      "practice.c3Title": "Research Strategy & Vertical Deployment",
      "practice.c3Body":
        "Scoping tractable ML problems, designing statistically sound empirical studies, and building clean vertical software prototypes using open-source and off-the-shelf models for non-hyperscale teams.",
      "research.label": "Selected Research Foundation",
      "research.intro":
        "Our methodology draws on peer-reviewed academic work spanning computer vision, risk software, computational biology, speech technology, and sustainability analytics.",
      "research.p1":
        "Nearshore computer vision & manifold learning—the research origin behind the RipCurrent AI name.",
      "research.p2":
        "Hybrid NLP & LLM analytics over 7,858 global sustainability reports across five major sectors.",
      "research.p3":
        "End-to-end audio classification & ASR pipeline validated against human experts and scaled across 1,592+ hours of classroom recordings.",
      "research.p4":
        "Longitudinal built-environment data mining introducing firm-level green building impact metrics.",
      "research.p5":
        "Representation learning for high-dimensional biomedical transcriptomics and survival modeling.",
      "research.p6":
        "Production-grade catastrophe risk software engineering for public insurance loss projection.",
      "principal.label": "Principal",
      "principal.name": "Anchen Sun, Ph.D.",
      "principal.role": "Founder & Principal",
      "principal.loc": "Sunnyvale, California",
      "principal.linkHome": "Homepage ↗",
      "principal.linkScholar": "Google Scholar ↗",
      "principal.bio1":
        "Anchen Sun holds a Ph.D. and M.S. in Electrical and Computer Engineering and a B.S. in Marine Science and Computer Science (Minor in Mathematics) from the University of Miami. His academic portfolio encompasses 28 peer-reviewed papers, preprints, and conference presentations spanning environmental computer vision, bioinformatics, computational psychology, catastrophe risk modeling, and corporate sustainability analytics.",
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
        "<strong>Independence &amp; Scope Notice:</strong> RipCurrent AI is an independent advisory practice founded and operated by Anchen Sun in a personal capacity, strictly separate from his full-time employment in software engineering. Practice areas are limited to non-conflicting domain-vertical applied machine learning (environmental sensing, sustainability analytics, biomedical, and speech data) and explicitly exclude cloud infrastructure, large-scale model serving, automated testing or qualification platforms, and general-purpose AI agent tooling. RipCurrent AI is not affiliated with, sponsored by, or endorsed by any current or former employer, and uses no proprietary third-party resources or non-public information."
    },
    zh: {
      htmlLang: "zh-CN",
      pageTitle: "RipCurrent AI — 垂类应用 AI 研究与落地咨询",
      metaDesc:
        "RipCurrent AI 是由孙安辰博士独立创立的应用 AI 研究与垂直场景落地咨询机构，专注于海岸环境感知、可持续发展数据、生物医学与语音等领域的机器学习方法与原型部署。",
      "nav.practice": "业务领域",
      "nav.research": "研究基础",
      "nav.principal": "主理人",
      "nav.contact": "联系我们",
      "hero.eyebrow": "应用 AI 研究与垂直场景落地咨询",
      "hero.title": "立足垂直领域的 AI，<br />从严谨研究到<em>可靠落地</em>。",
      "hero.subtitle":
        "RipCurrent AI 是一家独立运营的应用 AI 咨询机构，协助科研团队、垂直领域创业公司与行业客户将同行评议的机器学习方法转化为可部署的实际应用——聚焦海岸与环境感知、可持续发展数据分析、语音及生物医学等垂类场景。",
      "hero.ctaPrimary": "联系洽谈",
      "hero.ctaSecondary": "了解业务领域",
      "practice.label": "业务领域",
      "practice.c1Tag": "01 · 环境与建成世界",
      "practice.c1Title": "海岸、气候与可持续发展 AI",
      "practice.c1Body":
        "面向近岸与无人机环境监测的计算机视觉、物理气候与巨灾风险建模，以及面向企业可持续发展报告、LEED 绿色建筑与建成环境的结构化数据挖掘。",
      "practice.c2Tag": "02 · 科学与人类数据",
      "practice.c2Title": "生物医学、语音与多模态机器学习",
      "practice.c2Body":
        "面向高维基因组与临床预后的深度学习建模、真实噪杂环境下的自动化语音转写与说话人分析，以及面向特定垂直场景的多模态数据管线。",
      "practice.c3Tag": "03 · 咨询与原型落地",
      "practice.c3Title": "研究策略与垂直场景部署",
      "practice.c3Body":
        "协助非超大规模团队界定可落地的机器学习问题、设计严谨的统计实证方案，并基于开源与公开商业模型构建清晰、可复现的垂直软件原型。",
      "research.label": "精选研究基础",
      "research.intro":
        "我们的方法论植根于多项同行评议学术研究，横跨计算机视觉、巨灾风险软件、计算生物学、语音技术与可持续发展数据分析。",
      "research.p1":
        "近岸无人机视频离岸流检测与球面近局部等距流形嵌入——亦是 RipCurrent AI 品牌名称的学术渊源。",
      "research.p2":
        "融合 NLP 与大语言模型，对横跨五大行业的 7,858 份全球企业可持续发展报告开展演化分析。",
      "research.p3":
        "端到端课堂语音分类与自动转写管线（WSW 2.0），经专家标注验证并扩展至 1,592+ 小时真实录音。",
      "research.p4":
        "面向顶级建筑事务所 2000–2023 年 LEED 绿色建筑认证的长期数据挖掘与企业级绿色影响指标。",
      "research.p5":
        "基于深度对比学习的高维基因表达表征与癌症临床生存预后建模。",
      "research.p6":
        "面向公共保险巨灾损失预测的佛罗里达飓风损失模型生产级软件系统工程。",
      "principal.label": "主理人",
      "principal.name": "孙安辰 博士 · Anchen Sun",
      "principal.role": "创始人兼主理人",
      "principal.loc": "美国加州桑尼维尔 · Sunnyvale, CA",
      "principal.linkHome": "个人学术主页 ↗",
      "principal.linkScholar": "Google Scholar ↗",
      "principal.bio1":
        "孙安辰拥有迈阿密大学电子与计算机工程博士及硕士学位，以及海洋科学与计算机科学双专业学士学位（辅修数学）。累计发表及报告同行评议论文、预印本与国际会议成果 28 篇，研究横跨环境计算机视觉、生物信息学、计算心理学、巨灾风险建模与企业可持续发展数据分析。",
      "principal.bio2":
        "曾获 2024 年迈阿密大学电子与计算机工程系最佳研究生奖（Eliahu I. and Joyce Jury Award）、EPIC 2025 创新创业挑战赛决赛奖、CogSci 2025 学科多样性与融合奖，以及迈阿密大学 Frost 数据科学与计算研究所 Fellow。",
      "principal.cred1": "迈阿密大学 ECE 博士",
      "principal.cred2": "海洋科学 & 计算机双学位",
      "principal.cred3": "28 篇发表 · 230+ 次引用",
      "contact.label": "联系我们",
      "contact.lead":
        "如需垂类 AI 研究咨询、原型开发或技术合作，欢迎直接发送邮件联系：",
      "contact.copy": "复制",
      "contact.copied": "已复制",
      "contact.notice":
        "<strong>独立性与业务范围声明：</strong>RipCurrent AI 系孙安辰以个人身份独立创立并运营的咨询机构，与本人的全职软件工程工作完全分离。业务范围严格限定于无利益冲突的垂直领域应用机器学习与研究咨询（环境感知、可持续发展数据、生物医学及语音分析等），明确不涉及云基础设施、大规模模型推理服务、自动化测试或资质认证平台以及通用 AI Agent 工具链。本机构与任何现任或前任雇主均无隶属、赞助或背书关系，亦不使用任何第三方专有资源或非公开信息。"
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
