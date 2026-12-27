/**
 * Portfolio Template Main Application
 * Hydrates all content from window.PORTFOLIO_DATA and wires every interactive experience.
 */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // ---------- Utilities ----------
  const $ = (id) => document.getElementById(id);
  let toastTimer = null;

  function showToast(msg) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${label}: ${text}`),
        () => showToast(`${label}: ${text}`)
      );
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- 1. Hydrate Static Profile & Copy ----------
  document.title = DATA.meta.siteTitle;
  $("statusText").textContent = DATA.profile.statusLabel;
  $("statusLocation").textContent = DATA.profile.location;
  $("heroFirstName").textContent = DATA.profile.firstName;
  $("heroTagline").textContent = DATA.profile.heroTagline;
  $("heroBio").textContent = DATA.profile.heroBio;
  $("deskBookSig").textContent = DATA.profile.firstName;
  $("editorTabName").textContent = DATA.monitorCode.filename;
  $("pdfFileName").textContent = DATA.meta.resumeFileName;

  // Hero stack inline dots
  // Hero stack inline dots
  $("heroStack").innerHTML = DATA.profile.heroStack
    .map((item) => `<span>${escapeHtml(item)}</span>`)
    .join("");

  const heroTitleFallback = document.querySelector(".hero-title");
  if (heroTitleFallback && DATA.profile.firstName.length > 9) {
    heroTitleFallback.style.fontSize = "clamp(2.5rem, 4.4vw, 4.15rem)";
  }

  // Live Clock
  function updateClocks() {
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: DATA.profile.timezone || undefined,
      })
        .format(new Date())
        .toLowerCase();
      $("statusClock").textContent = `${formatted} ${DATA.profile.timezoneLabel || ""}`.trim();
      $("dockClock").textContent = formatted;
    } catch {
      const now = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      $("statusClock").textContent = now;
      $("dockClock").textContent = now;
    }
  }
  updateClocks();
  setInterval(updateClocks, 30000);

  // ---------- 2. Hero Monitor Typing Animation ----------
  function buildCodeLines() {
    const c = DATA.monitorCode;
    const lines = [
      `<span class="tok-kw">const</span> <span class="tok-var">${escapeHtml(c.objectName)}</span> = {`,
    ];
    for (const f of c.fields) {
      if (f.type === "open") {
        lines.push(`  <span class="tok-key">${escapeHtml(f.key)}</span>: {`);
      } else if (f.type === "close") {
        lines.push(`  }`);
      } else if (f.type === "nested") {
        lines.push(`  <span class="tok-key">${escapeHtml(f.key)}</span>: <span class="tok-str">${escapeHtml(f.value)}</span>`);
      } else if (f.type === "nested-num") {
        lines.push(`  <span class="tok-key">${escapeHtml(f.key)}</span>: <span class="tok-num">${escapeHtml(f.value)}</span>`);
      } else if (f.type === "array") {
        lines.push(`  <span class="tok-key">${escapeHtml(f.key)}</span>: <span class="tok-str">${escapeHtml(f.value)}</span>,`);
      } else {
        lines.push(`  <span class="tok-key">${escapeHtml(f.key)}</span>: <span class="tok-str">${escapeHtml(f.value)}</span>,`);
      }
    }
    lines.push(`};`);
    return lines;
  }

  const codeTarget = $("editorBody").querySelector("code");
  const fullCodeLines = buildCodeLines();
  let lineIndex = 0;

  function revealCodeLines() {
    if (lineIndex <= fullCodeLines.length) {
      codeTarget.innerHTML =
        fullCodeLines.slice(0, lineIndex).join("\n") + '<span class="tok-cursor"></span>';
      lineIndex += 1;
      setTimeout(revealCodeLines, 165);
    }
  }
  revealCodeLines();

  // ---------- 3. Wire Real Uploaded PDF Résumé ----------
  const resumePdfUrl = DATA.meta.resumePdfUrl || "assets/Pugazhmathi-B-Resume.pdf";
  const resumeFileName = DATA.meta.resumeFileName || "Pugazhmathi-B-Resume.pdf";

  function wireResumeLinks() {
    if ($("pdfEmbedFrame")) $("pdfEmbedFrame").src = `${resumePdfUrl}#toolbar=1&navpanes=0&view=FitH`;
    if ($("pdfOpenNewBtn")) $("pdfOpenNewBtn").href = resumePdfUrl;
    if ($("pdfDownloadBtn")) {
      $("pdfDownloadBtn").href = resumePdfUrl;
      $("pdfDownloadBtn").setAttribute("download", resumeFileName);
    }
    if ($("contactResumeRow")) $("contactResumeRow").href = resumePdfUrl;
    if ($("contactResumeFile")) $("contactResumeFile").textContent = resumeFileName;
    if ($("bookPdfOpenBtn")) $("bookPdfOpenBtn").href = resumePdfUrl;
    if ($("bookPdfDownloadBtn")) {
      $("bookPdfDownloadBtn").href = resumePdfUrl;
      $("bookPdfDownloadBtn").setAttribute("download", resumeFileName);
    }
  }
  wireResumeLinks();

  // ---------- 4. Lamp & Pull-Cord Interactions ----------
  const pullCordWidget = $("pullCordWidget");
  const pullCordBtn = $("pullCordBtn");
  const cordMenu = $("cordMenu");
  const cordHint = $("cordHint");
  let lampOn = true;

  function setLampState(on, showMenu) {
    lampOn = on;
    document.body.classList.toggle("lamp-on", lampOn);
    document.body.classList.toggle("lamp-off", !lampOn);
    if (typeof showMenu === "boolean") {
      pullCordWidget.classList.toggle("open", showMenu);
      cordMenu.setAttribute("aria-hidden", String(!showMenu));
    }
    cordHint.textContent = lampOn
      ? "Pull the cord again to switch the lamp off."
      : "Pull the cord again to switch the lamp back on.";
  }

  $("deskLampBtn").addEventListener("click", () => {
    setLampState(!lampOn, !lampOn ? true : false);
  });

  pullCordBtn.addEventListener("click", () => {
    pullCordBtn.classList.remove("pulling");
    void pullCordBtn.offsetWidth;
    pullCordBtn.classList.add("pulling");
    const isOpen = pullCordWidget.classList.contains("open");
    if (!isOpen) {
      setLampState(false, true);
    } else {
      setLampState(true, false);
    }
  });

  cordMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      pullCordWidget.classList.remove("open");
      cordMenu.setAttribute("aria-hidden", "true");
    });
  });

  // ---------- 5. Monitor Modes (Code / Zoom / Real PDF Résumé) ----------
  let monitorMode = "code";
  const deskMonitor = $("deskMonitor");
  const monitorAnchor = $("monitorAnchor");

  function setMonitorFocused(focused) {
    document.body.classList.toggle("monitor-focused", focused);
    if (focused && deskMonitor.parentElement !== document.body) {
      document.body.appendChild(deskMonitor);
    } else if (!focused && monitorAnchor && monitorAnchor.parentElement && deskMonitor.parentElement === document.body) {
      monitorAnchor.parentElement.insertBefore(deskMonitor, monitorAnchor.nextSibling);
    }
  }

  function setMonitorMode(mode, focus = false) {
    monitorMode = mode;
    document.querySelectorAll(".monitor-mode").forEach((el) => el.classList.remove("active"));

    if (mode === "pdf") {
      $("monitorPdfMode").classList.add("active");
      $("monitorPdfMode").setAttribute("aria-hidden", "false");
      setMonitorFocused(true);
      const frame = $("pdfEmbedFrame");
      if (frame) frame.src = `${resumePdfUrl}#toolbar=1&navpanes=0&view=FitH`;
    } else {
      $("monitorCodeMode").classList.add("active");
      setMonitorFocused(focus);
      $("zoomMonitorBtn").textContent = focus ? "Shrink" : "Expand";
    }
  }

  function jumpToYogaMat() {
    workIdx = 0;
    renderWorkCard();
    const workSection = $("work");
    if (workSection) workSection.scrollIntoView({ behavior: "smooth" });
    showToast("Highlighting Smart AI Yoga Mat (Best Project)");
  }

  $("zoomMonitorBtn").addEventListener("click", () => {
    const focused = document.body.classList.contains("monitor-focused");
    setMonitorMode("code", !focused);
  });

  $("jumpYogaMatBtn").addEventListener("click", jumpToYogaMat);
  $("stickyYogaNote").addEventListener("click", jumpToYogaMat);

  $("monitorResumeBtn").addEventListener("click", () => setMonitorMode("pdf"));
  $("openResumeHeroBtn").addEventListener("click", () => setMonitorMode("pdf"));
  $("stickyResumeNote").addEventListener("click", () => setMonitorMode("pdf"));
  $("cordResumeBtn").addEventListener("click", () => {
    pullCordWidget.classList.remove("open");
    setMonitorMode("pdf");
  });
  $("closePdfBtn").addEventListener("click", () => setMonitorMode("code", false));

  // Clicking outside zoomed monitor closes it
  document.addEventListener("click", (e) => {
    if (!document.body.classList.contains("monitor-focused")) return;
    if (e.target.closest("#deskMonitor")) return;
    if (
      e.target.closest("#openResumeHeroBtn") ||
      e.target.closest("#cordResumeBtn") ||
      e.target.closest("#stickyResumeNote") ||
      e.target.closest("#monitorResumeBtn")
    ) {
      return;
    }
    setMonitorMode("code", false);
  });

  // ---------- 6. 3D Flipping Book Modal (Skills & Résumé) ----------
  const bookModal = $("bookModal");
  const book3dWrap = $("book3dWrap");
  const book3d = $("book3d");
  const bookPageIndicator = $("bookPageIndicator");
  let bookSheets = [];
  let currentSheetIndex = 0;

  function renderBook(type) {
    book3d.innerHTML = "";
    currentSheetIndex = 0;
    const isSkills = type === "skills";
    const sheetsConfig = isSkills ? buildSkillsSheets() : buildResumeSheets();

    sheetsConfig.forEach((cfg, idx) => {
      const sheet = document.createElement("div");
      sheet.className = "book-sheet";
      sheet.style.zIndex = String(sheetsConfig.length - idx);
      sheet.innerHTML = `
        <div class="sheet-face sheet-front">${cfg.front}</div>
        <div class="sheet-face sheet-back">${cfg.back}</div>
      `;
      sheet.addEventListener("click", () => {
        if (sheet.classList.contains("flipped")) flipPrev();
        else flipNext();
      });
      book3d.appendChild(sheet);
    });

    bookSheets = Array.from(book3d.querySelectorAll(".book-sheet"));
    book3dWrap.classList.toggle("is-resume-book", !isSkills);
    if ($("bookPdfActions")) {
      $("bookPdfActions").style.display = isSkills ? "none" : "flex";
    }
    updateBookUI();
    bookModal.classList.add("open");
    bookModal.setAttribute("aria-hidden", "false");
  }

  function buildSkillsSheets() {
    const sb = DATA.skillsBook;
    const p = DATA.profile;
    const pageHtml = (pg) => `
      <div class="book-page">
        <div class="book-page-head">
          <span>${escapeHtml(pg.heading)}</span>
          <span>${escapeHtml(pg.pageNumber)}</span>
        </div>
        ${pg.groups
          .map(
            (g) => `
          <div class="skill-group">
            <h4>${escapeHtml(g.label)}</h4>
            <p>${escapeHtml(g.items.join(" · "))}</p>
          </div>`
          )
          .join("")}
      </div>
    `;

    return [
      {
        front: `
          <div class="book-cover burgundy" style="height:100%">
            <span class="cover-kicker">${escapeHtml(sb.chapter)}</span>
            <span class="cover-sig">${escapeHtml(p.signature)}</span>
            <span class="cover-title">${escapeHtml(sb.title)}</span>
            <span class="cover-subtitle">${escapeHtml(sb.subtitle)}</span>
            <span class="cover-prompt">Click to open →</span>
          </div>`,
        back: pageHtml(sb.pages[0]),
      },
      {
        front: pageHtml(sb.pages[1]),
        back: `
          <div class="book-cover burgundy" style="height:100%">
            <span class="cover-kicker">${escapeHtml(p.fullName.toUpperCase())}</span>
            <span class="cover-sig">${escapeHtml(p.signature)}</span>
            <span class="cover-subtitle" style="font-size:1rem">${escapeHtml(sb.backNote)}</span>
            <span class="cover-prompt">${escapeHtml(DATA.meta.portfolioUrl)}</span>
          </div>`,
      },
    ];
  }

  function buildResumeSheets() {
    const p = DATA.profile;
    const r = DATA.resume;
    return [
      {
        front: `
          <div class="book-cover navy" style="height:100%">
            <span class="cover-kicker">RÉSUMÉ · ${escapeHtml(DATA.meta.year)}</span>
            <span class="cover-sig">${escapeHtml(p.signature)}</span>
            <span class="cover-title" style="font-size:1.75rem">${escapeHtml(p.fullName)}</span>
            <span class="cover-subtitle" style="font-size:1.05rem">${escapeHtml(p.role)}</span>
            <span class="cover-prompt">Click to open →</span>
          </div>`,
        back: `
          <div class="book-page">
            <div class="book-page-head"><span>SUMMARY & EDUCATION</span><span>01</span></div>
            <div class="skill-group">
              <h4>PROFILE</h4>
              <p>${escapeHtml(r.summary)}</p>
            </div>
            <div class="skill-group">
              <h4>CORE STACK</h4>
              <p>${escapeHtml(p.heroStack.join(" · "))}</p>
            </div>
            <div class="skill-group">
              <h4>EDUCATION</h4>
              ${r.education
                .map(
                  (ed) =>
                    `<p><strong>${escapeHtml(ed.degree)}</strong><br/>${escapeHtml(ed.school)} · ${escapeHtml(ed.period)}</p>`
                )
                .join("")}
            </div>
          </div>`,
      },
      {
        front: `
          <div class="book-page book-page-pdf">
            <div class="book-page-head">
              <span>${escapeHtml(resumeFileName)}</span>
              <span>PDF</span>
            </div>
            <div class="book-pdf-wrap">
              <iframe
                class="book-pdf-iframe"
                src="${escapeHtml(resumePdfUrl)}#toolbar=0&navpanes=0&view=FitH"
                title="${escapeHtml(p.fullName)} Resume PDF"
              ></iframe>
            </div>
          </div>`,
        back: `
          <div class="book-cover navy" style="height:100%">
            <span class="cover-kicker">GET IN TOUCH</span>
            <span class="cover-sig">${escapeHtml(p.signature)}</span>
            <span class="cover-subtitle" style="font-size:1rem">${escapeHtml(p.email)}</span>
            ${p.phone ? `<span class="cover-subtitle" style="font-size:0.9rem;margin-top:4px">${escapeHtml(p.phone)}</span>` : ""}
            <span class="cover-prompt">${escapeHtml(DATA.meta.portfolioUrl)}</span>
          </div>`,
      },
    ];
  }

  function updateBookUI() {
    const total = bookSheets.length;
    book3dWrap.classList.toggle("is-open", currentSheetIndex > 0 && currentSheetIndex < total);
    book3dWrap.classList.toggle("is-back", currentSheetIndex === total);
    bookSheets.forEach((sheet, idx) => {
      if (idx < currentSheetIndex) {
        sheet.classList.add("flipped");
        sheet.style.zIndex = String(idx + 1);
      } else {
        sheet.classList.remove("flipped");
        sheet.style.zIndex = String(total - idx);
      }
    });
    if (currentSheetIndex === 0) bookPageIndicator.textContent = "Front Cover";
    else if (currentSheetIndex === total) bookPageIndicator.textContent = "Back Cover";
    else bookPageIndicator.textContent = `Spread ${currentSheetIndex} / ${total - 1}`;
  }

  function flipNext() {
    if (currentSheetIndex < bookSheets.length) {
      currentSheetIndex += 1;
      updateBookUI();
    }
  }

  function flipPrev() {
    if (currentSheetIndex > 0) {
      currentSheetIndex -= 1;
      updateBookUI();
    }
  }

  function closeBookModal() {
    bookModal.classList.remove("open");
    bookModal.setAttribute("aria-hidden", "true");
  }

  $("openSkillsBookBtn").addEventListener("click", () => renderBook("skills"));
  $("stickySkillsNote").addEventListener("click", () => renderBook("skills"));
  $("bookNextBtn").addEventListener("click", flipNext);
  $("bookPrevBtn").addEventListener("click", flipPrev);
  $("closeBookModalBtn").addEventListener("click", closeBookModal);
  bookModal.addEventListener("click", (e) => {
    if (e.target === bookModal) closeBookModal();
  });

  // ---------- 7. Side Projects Section ----------
  $("projectsEyebrow").textContent = DATA.sideProjects.eyebrow;
  $("projectsHeading").textContent = DATA.sideProjects.heading;

  function renderProjectPreview(item) {
    if (item.previewType === "chat") {
      return (item.previewMessages || [])
        .map(
          (m) => `
        <div class="chat-bubble-row ${m.isAssistant ? "assistant" : ""}">
          <span class="chat-sender">${escapeHtml(m.sender)}</span>
          <span class="${m.isCommand ? "chat-cmd" : ""}">${escapeHtml(m.text)}</span>
        </div>`
        )
        .join("");
    }
    if (item.previewType === "bookstore") {
      return `
        <div class="dash-mock">
          <div class="dash-top"><strong>BOOKSTORE CATALOG</strong><span>Direct Buy</span></div>
          <div class="book-grid-mock">
            <div class="bm-card"><span class="bm-spine" style="background:#772634"></span><small>Clean Code</small></div>
            <div class="bm-card"><span class="bm-spine" style="background:#1c3d72"></span><small>DSA Guide</small></div>
            <div class="bm-card"><span class="bm-spine" style="background:#b97128"></span><small>Python 101</small></div>
          </div>
          <div class="dash-row"><span>Cart · Ready to checkout</span><strong style="color:#b9621a">Buy Now →</strong></div>
        </div>`;
    }
    if (item.previewType === "portfolio") {
      return `
        <div class="port-mock">
          <div class="pm-mini-glow"></div>
          <div class="pm-mini-left">
            <span class="pm-mini-pill">● Chennai, IST</span>
            <strong>Hi, I'm Pugazhmathi.</strong>
            <div class="pm-mini-btns"><span>Work</span><i>Résumé</i></div>
          </div>
          <div class="pm-mini-desk">
            <div class="pm-mini-screen">pugazh.ts</div>
            <div class="pm-mini-book">Skills</div>
          </div>
        </div>`;
    }
    return `
      <div class="term-mock">
        <div>$ leetcode practice --lang=java,python,cpp</div>
        <div class="term-ok">✓ OOP Concepts &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Solid</div>
        <div class="term-ok">✓ Arrays &amp; Trees &nbsp;&nbsp;&nbsp;&nbsp; Solving daily</div>
        <div class="term-warn">★ Sem 1: 8.39 &nbsp; Sem 2: 8.14 CGPA</div>
        <div style="opacity:.6">Learn Forward → Class of 2029</div>
      </div>`;
  }

  const projectsGrid = $("projectsGrid");
  projectsGrid.innerHTML = DATA.sideProjects.items
    .map(
      (item, idx) => `
    <button type="button" class="project-card" data-project-idx="${idx}">
      <div class="project-preview">${renderProjectPreview(item)}</div>
      <div class="project-body">
        <p class="project-cat">${escapeHtml(item.category)}</p>
        <h3 class="project-title">${escapeHtml(item.title)}</h3>
        <p class="project-desc">${escapeHtml(item.description)}</p>
      </div>
    </button>`
    )
    .join("");

  const projectModal = $("projectModal");
  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const item = DATA.sideProjects.items[Number(card.dataset.projectIdx)];
      $("pmCategory").textContent = item.category;
      $("pmTitle").textContent = item.title;
      $("pmDesc").textContent = item.description;
      $("pmDetails").textContent = item.details;
      $("pmTags").innerHTML = item.tags
        .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
        .join("");
      $("pmLiveBtn").href = item.liveUrl || "#";
      $("pmRepoBtn").href = item.repoUrl || "#";
      projectModal.classList.add("open");
      projectModal.setAttribute("aria-hidden", "false");
    });
  });

  function closeProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
  }
  $("closeProjectModalBtn").addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // ---------- 8. Production Work Carousel & Animated Pipeline ----------
  $("workEyebrow").textContent = DATA.work.eyebrow;
  $("workHeading").textContent = DATA.work.heading;
  $("workSubtitle").textContent = DATA.work.subtitle;
  $("workTotalCount").textContent = String(DATA.work.items.length).padStart(2, "0");

  let workIdx = 0;
  let pipeStep = 0;
  let pipeTimer = null;

  function renderWorkCard() {
    const item = DATA.work.items[workIdx];
    $("workCurrentIndex").textContent = item.index;
    $("workCard").innerHTML = `
      <div>
        <div class="work-meta">${escapeHtml(item.index)} &nbsp;·&nbsp; ${escapeHtml(item.eyebrow)}</div>
        <h3 class="work-title">${escapeHtml(item.title)}</h3>
        <p class="work-summary">${escapeHtml(item.summary)}</p>
        <div class="work-stats">
          ${item.stats
            .map(
              (s) => `
            <div>
              <div class="stat-value">${escapeHtml(s.value)}</div>
              <div class="stat-label">${escapeHtml(s.label)}</div>
            </div>`
            )
            .join("")}
        </div>
        <div class="tag-row">
          ${item.tags.map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join("")}
        </div>
        <button type="button" class="work-expand-btn" id="workExpandBtn">
          How I did it <span aria-hidden="true">↓</span>
        </button>
        <div class="work-details" id="workDetails">
          <div class="work-detail-item"><strong>Problem</strong><p>${escapeHtml(item.details.problem)}</p></div>
          <div class="work-detail-item"><strong>Approach</strong><p>${escapeHtml(item.details.approach)}</p></div>
          <div class="work-detail-item"><strong>Outcome</strong><p>${escapeHtml(item.details.outcome)}</p></div>
        </div>
      </div>
      <div class="work-pipeline" id="workPipeline">
        <div class="pipeline-line" aria-hidden="true"></div>
        ${item.pipeline
          .map(
            (step, i) =>
              `<div class="pipeline-node ${i === 0 ? "active" : ""}" data-step="${i}">${escapeHtml(step)}</div>`
          )
          .join("")}
      </div>
    `;

    $("workExpandBtn").addEventListener("click", (e) => {
      const details = $("workDetails");
      const open = details.classList.toggle("open");
      e.currentTarget.innerHTML = open
        ? 'Hide the details <span aria-hidden="true">↑</span>'
        : 'How I did it <span aria-hidden="true">↓</span>';
    });

    clearInterval(pipeTimer);
    pipeStep = 0;
    pipeTimer = setInterval(() => {
      const nodes = document.querySelectorAll("#workPipeline .pipeline-node");
      if (!nodes.length) return;
      pipeStep = (pipeStep + 1) % nodes.length;
      nodes.forEach((n, i) => n.classList.toggle("active", i === pipeStep));
    }, 1500);
  }

  $("workPrevBtn").addEventListener("click", () => {
    workIdx = (workIdx - 1 + DATA.work.items.length) % DATA.work.items.length;
    renderWorkCard();
  });
  $("workNextBtn").addEventListener("click", () => {
    workIdx = (workIdx + 1) % DATA.work.items.length;
    renderWorkCard();
  });
  renderWorkCard();

  // ---------- 9. Interactive Glowing SVG Roadmap ----------
  $("journeyEyebrow").textContent = DATA.roadmap.eyebrow;
  $("journeyHeading").textContent = DATA.roadmap.heading;
  $("roadmapHint").textContent = DATA.roadmap.hint;

  const milestones = DATA.roadmap.milestones;
  const activePath = $("roadmapActivePath");
  const pathLen = activePath.getTotalLength();
  activePath.style.strokeDasharray = `${pathLen}`;
  const nodesGroup = $("roadmapNodes");
  $("roadmapStepTotal").textContent = String(milestones.length).padStart(2, "0");

  // Precompute evenly spaced coordinates along the SVG sine-wave road
  const nodeCoords = milestones.map((m, i) => {
    const frac = milestones.length === 1 ? 0 : i / (milestones.length - 1);
    const pt = activePath.getPointAtLength(frac * pathLen);
    return { ...m, x: pt.x, y: pt.y, frac };
  });

  nodeCoords.forEach((n, i) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "road-node-group");
    g.setAttribute("data-idx", String(i));

    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", n.x.toFixed(1));
    dot.setAttribute("cy", n.y.toFixed(1));
    dot.setAttribute("r", "6");
    dot.setAttribute("fill", "#2c303e");
    dot.setAttribute("stroke", "#0b0d14");
    dot.setAttribute("stroke-width", "2");
    dot.setAttribute("class", "road-node-dot");

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", n.x.toFixed(1));
    label.setAttribute("y", (n.y + (i % 2 === 0 ? 26 : -16)).toFixed(1));
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "road-node-label");
    label.textContent = n.shortLabel;

    g.appendChild(dot);
    g.appendChild(label);
    g.addEventListener("click", () => setRoadmapIndex(i));
    nodesGroup.appendChild(g);
  });

  let roadIdx = 0;
  function setRoadmapIndex(idx) {
    roadIdx = Math.max(0, Math.min(milestones.length - 1, idx));
    const m = nodeCoords[roadIdx];
    $("roadmapYear").textContent = m.year;
    $("roadmapBadge").textContent = m.badge;
    $("roadmapTitle").textContent = m.title;
    $("roadmapPlace").textContent = m.place;
    $("roadmapDesc").textContent = m.description;
    $("roadmapStepNum").textContent = m.step;
    $("roadmapStepBarFill").style.width = `${((roadIdx + 1) / milestones.length) * 100}%`;

    activePath.style.strokeDashoffset = `${pathLen * (1 - m.frac)}`;
    nodesGroup.querySelectorAll(".road-node-group").forEach((g, i) => {
      g.classList.toggle("reached", i <= roadIdx);
      const circle = g.querySelector("circle");
      if (i === roadIdx) {
        circle.setAttribute("r", "9");
        circle.setAttribute("fill", "#fff1d0");
        circle.setAttribute("filter", "url(#amberGlow)");
      } else if (i < roadIdx) {
        circle.setAttribute("r", "6");
        circle.setAttribute("fill", "#f3a652");
        circle.removeAttribute("filter");
      } else {
        circle.setAttribute("r", "5");
        circle.setAttribute("fill", "#2c303e");
        circle.removeAttribute("filter");
      }
    });
  }

  $("roadmapPrevBtn").addEventListener("click", () => setRoadmapIndex(roadIdx - 1));
  $("roadmapNextBtn").addEventListener("click", () => setRoadmapIndex(roadIdx + 1));
  setRoadmapIndex(0);

  // ---------- 10. Contact Section & Draggable Desk Mat ----------
  const p = DATA.profile;
  $("contactEyebrow").textContent = DATA.contact.eyebrow;
  $("contactLead").textContent = DATA.contact.headingLead;
  $("contactAccent").textContent = DATA.contact.headingAccent;
  $("contactDesc").textContent = DATA.contact.description;
  $("contactEmail").textContent = p.email;
  if ($("contactPhone") && p.phone) $("contactPhone").textContent = p.phone;
  $("contactLinkedin").textContent = p.linkedinLabel;
  $("contactLinkedinRow").href = p.linkedinUrl;
  $("contactGithub").textContent = p.githubLabel;
  $("contactGithubRow").href = p.githubUrl;

  $("miniBookYear").textContent = DATA.meta.year;
  $("miniBookSig").textContent = p.signature;
  $("miniBookName").textContent = p.fullName;
  $("miniBookRole").textContent = p.role;
  $("polaroidCaption").textContent = p.polaroidCaption;
  if (p.polaroidPhoto) {
    $("polaroidPhoto").innerHTML = `<img src="${escapeHtml(p.polaroidPhoto)}" alt="${escapeHtml(p.fullName)}" />`;
  }
  $("bizCardName").textContent = p.fullName;
  $("bizCardRole").textContent = p.role.toUpperCase();
  $("bizCardEmail").textContent = p.email;
  $("stickerGithubLink").href = p.githubUrl;
  $("stickerLinkedinLink").href = p.linkedinUrl;
  $("contactStickyNote").textContent = p.availabilityNote;
  $("footerYear").textContent = DATA.meta.year;
  $("footerName").textContent = p.fullName;

  $("copyEmailRow").addEventListener("click", () => copyText(p.email, "Email"));
  if ($("copyPhoneRow") && p.phone) {
    $("copyPhoneRow").addEventListener("click", () => copyText(p.phone, "Phone"));
  }

  // Draggable items on Contact Desk Mat
  const deskMat = $("contactDeskMat");
  let topZ = 10;

  deskMat.querySelectorAll("[data-draggable]").forEach((el) => {
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let moved = false;
    let dragging = false;

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      topZ += 1;
      el.style.zIndex = String(topZ);
      el.classList.add("dragging");
      el.setPointerCapture(e.pointerId);
      const rect = el.getBoundingClientRect();
      const parentRect = deskMat.getBoundingClientRect();
      origLeft = rect.left - parentRect.left;
      origTop = rect.top - parentRect.top;
      startX = e.clientX;
      startY = e.clientY;
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 5) moved = true;
      const maxX = deskMat.clientWidth - el.offsetWidth - 8;
      const maxY = deskMat.clientHeight - el.offsetHeight - 8;
      const nextX = Math.max(8, Math.min(maxX, origLeft + dx));
      const nextY = Math.max(8, Math.min(maxY, origTop + dy));
      el.style.left = `${nextX}px`;
      el.style.top = `${nextY}px`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("dragging");
    };

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);

    // Suppress accidental click after dragging
    el.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      },
      true
    );
  });

  $("openResumeBookBtn").addEventListener("click", () => {
    renderBook("resume");
    // Open straight to the spread showing the real uploaded PDF!
    setTimeout(() => {
      if (currentSheetIndex === 0) flipNext();
    }, 180);
  });
  $("bizCardBtn").addEventListener("click", () => copyText(p.email, "Email"));

  // ---------- 11. Keyboard Shortcuts ----------
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (bookModal.classList.contains("open")) closeBookModal();
      else if (projectModal.classList.contains("open")) closeProjectModal();
      else if (document.body.classList.contains("monitor-focused") || monitorMode !== "code") {
        setMonitorMode("code", false);
      } else if (pullCordWidget.classList.contains("open")) {
        pullCordWidget.classList.remove("open");
      }
    }
    if (bookModal.classList.contains("open")) {
      if (e.key === "ArrowRight") flipNext();
      if (e.key === "ArrowLeft") flipPrev();
    }
  });

  // ---------- 12. Floating Dock Active Scroll Spy ----------
  const dockLinks = Array.from(document.querySelectorAll(".dock-link"));
  const sections = Array.from(document.querySelectorAll("section[data-section]"));

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.section;
          dockLinks.forEach((l) => l.classList.toggle("active", l.dataset.nav === id));
        }
      });
    },
    { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
  );

  sections.forEach((s) => spy.observe(s));
})();
