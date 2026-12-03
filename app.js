/* ==========================================================================
   SIDIBAY ENGINEERING & ROBOTICS — INTERACTIVE ENGINE (app.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initIntroScreen();
  initNavigationAndScrollSpy();
  initBackToTop();
  renderAllArchiveSections();
  initModalControls();
  initSlidingWords();
  initDustParticles();
});

/* --------------------------------------------------------------------------
   1. CINEMATIC STARTUP SCREEN (~6 SECONDS, ONCE PER SESSION)
   -------------------------------------------------------------------------- */
function initIntroScreen() {
  const introScreen = document.getElementById("introScreen");
  const skipBtn = document.getElementById("skipIntroBtn");
  if (!introScreen) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alreadyShown = sessionStorage.getItem("sidibay_intro_seen") === "true";

  const hideIntro = () => {
    introScreen.classList.add("hidden");
    sessionStorage.setItem("sidibay_intro_seen", "true");
  };

  if (alreadyShown || prefersReducedMotion) {
    introScreen.style.display = "none";
    return;
  }

  const autoTimer = setTimeout(hideIntro, 5800);

  if (skipBtn) {
    skipBtn.addEventListener("click", () => {
      clearTimeout(autoTimer);
      hideIntro();
    });
  }
}

/* --------------------------------------------------------------------------
   2. MOBILE NAVIGATION & ACTIVE SECTION SCROLL-SPY
   -------------------------------------------------------------------------- */
function initNavigationAndScrollSpy() {
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinksList = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if (mobileBtn && navLinksList) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = navLinksList.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinksList.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   3. BACK-TO-TOP FLOATING BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backBtn = document.getElementById("backToTopBtn");
  if (!backBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
      backBtn.classList.add("visible");
    } else {
      backBtn.classList.remove("visible");
    }
  });

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --------------------------------------------------------------------------
   4. HELPER: STATUS BADGE GENERATOR
   -------------------------------------------------------------------------- */
function getStatusBadge(status) {
  const clean = (status || "CONCEPT").toUpperCase();
  const slug = clean.toLowerCase().replace(/\s+/g, "-");
  return `<span class="status-badge status-${slug}">${clean}</span>`;
}

/* --------------------------------------------------------------------------
   5. RENDER ARCHIVE SECTIONS FROM data.js
   -------------------------------------------------------------------------- */
function renderAllArchiveSections() {
  if (typeof SIDIBAY_DATA === "undefined") return;

  renderBook1();
  renderBook2("ALL");
  renderBook3();
  renderBook4();
  renderGallery();
  renderActivity();
}

function renderBook1() {
  const container = document.getElementById("book1Container");
  const statsEl = document.getElementById("book1Stats");
  const latestEl = document.getElementById("book1LatestNote");
  const photoWrap = document.getElementById("book1PhotoGallery");
  if (!container || !SIDIBAY_DATA.book1) return;

  // Count experiments across all parts
  const allInner = SIDIBAY_DATA.book1.flatMap((p) => p.experiments || []);
  const total = allInner.length;
  const completed = allInner.filter((e) => e.status === "COMPLETED").length;
  const inProgress = allInner.filter((e) => e.status === "IN PROGRESS").length;

  if (statsEl) {
    statsEl.innerHTML = `
      <div style="background:rgba(0,229,255,0.08); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid rgba(0,229,255,0.2);">
        <span style="color:var(--text-muted); display:block; font-size:0.68rem;">DOCUMENTED</span>
        <strong style="color:#fff; font-size:1.05rem;">${total}</strong>
      </div>
      <div style="background:rgba(16,185,129,0.1); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid rgba(16,185,129,0.3);">
        <span style="color:var(--text-muted); display:block; font-size:0.68rem;">COMPLETED</span>
        <strong style="color:#6ee7b7; font-size:1.05rem;">${completed}</strong>
      </div>
      <div style="background:rgba(30,144,255,0.12); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid rgba(30,144,255,0.3);">
        <span style="color:var(--text-muted); display:block; font-size:0.68rem;">IN PROGRESS</span>
        <strong style="color:#6bb8ff; font-size:1.05rem;">${inProgress}</strong>
      </div>
      <div style="background:rgba(200,212,230,0.08); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid rgba(200,212,230,0.25);">
        <span style="color:var(--text-muted); display:block; font-size:0.68rem;">PART 3</span>
        <strong style="color:var(--text-silver); font-size:1.05rem;">Planned</strong>
      </div>
    `;
  }

  if (latestEl) {
    latestEl.textContent = "LATEST ACTIVE: Exp 16 — Hydraulic Scissor / X Lifter (Part 02)";
  }

  // Render the 3 clean Part Cards
  container.innerHTML = SIDIBAY_DATA.book1
    .map(
      (item, idx) => `
      <article class="glass-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
            <span class="card-id">${item.part}</span>
            ${getStatusBadge(item.status)}
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-text">${item.summary}</p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          <button type="button" class="btn btn-primary btn-sm" onclick="openBook1Modal(${idx})">View Record</button>
          ${
            item.pdfUrl
              ? `<a href="${item.pdfUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Open PDF</a>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");

  // Scientific Photography Gallery (Displays your cool experiment photos)
  if (photoWrap) {
    const photos = [
      { src: "assets/images/bg-1.jpg", title: "Exp 16: Hydraulic Scissor / X Lifter & Studio Bench" },
      { src: "assets/images/bg-2.jpg", title: "Electronics Soldering & Circuit Assembly" },
      { src: "assets/images/bg-3.jpg", title: "Arduino & Relay Control Testing" }
    ];
    photoWrap.innerHTML = photos
      .map(
        (p) => `
        <article class="glass-card" style="padding:0.85rem; cursor:pointer;" onclick="enlargeExperimentPhoto('${p.src}', '${p.title.replace(/'/g, "\\'")}')">
          <img src="${p.src}" alt="${p.title}" loading="lazy"
            style="width:100%; height:160px; object-fit:cover; border-radius:8px; margin-bottom:0.6rem; border:1px solid rgba(0,229,255,0.25);" />
          <h4 class="card-title" style="font-size:0.92rem; margin:0;">${p.title}</h4>
          <span style="font-size:0.72rem; color:var(--cyan); margin-top:0.35rem;">Click to enlarge ↗</span>
        </article>
      `
      )
      .join("");
  }
}

function enlargeExperimentPhoto(src, caption) {
  showModal(
    "SCIENTIFIC PHOTOGRAPHY GALLERY",
    caption,
    `<img src="${src}" alt="${caption}" style="width:100%; max-height:70vh; object-fit:contain; border-radius:12px; border:1px solid rgba(0,229,255,0.3); background:#040914;" />`
  );
}

function openBook1Modal(idx) {
  const partObj = SIDIBAY_DATA.book1[idx];
  if (!partObj) return;

  const exps = partObj.experiments || [];
  const expHtml =
    exps.length === 0
      ? `<p style="color:var(--text-silver); margin:1rem 0;">Experiments 26 onwards are scheduled for upcoming documentation.</p>`
      : exps
          .map(
            (e) => `
            <details style="background:rgba(4,10,24,0.65); border:1px solid rgba(0,229,255,0.22); border-radius:10px; padding:0.85rem 1rem; margin-bottom:0.75rem;">
              <summary style="cursor:pointer; font-weight:700; color:#fff; display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                <span>Exp ${e.num}: ${e.title}</span>
                ${getStatusBadge(e.status)}
              </summary>
              <div style="margin-top:0.85rem; padding-top:0.75rem; border-top:1px solid rgba(200,212,230,0.15); font-size:0.9rem;">
                <p style="margin-bottom:0.5rem;"><strong style="color:var(--cyan);">Aim:</strong> ${e.aim}</p>
                <p style="margin-bottom:0.5rem;"><strong style="color:var(--cyan);">Theory:</strong> ${e.theory}</p>
                <p style="margin-bottom:0.5rem;"><strong style="color:var(--cyan);">Materials:</strong> ${e.materials}</p>
                <p style="margin-bottom:0.5rem;"><strong style="color:var(--cyan);">Procedure:</strong> ${e.procedure}</p>
                <p style="margin-bottom:0.5rem;"><strong style="color:var(--cyan);">Observations:</strong> ${e.observations}</p>
                <p style="margin-bottom:0;"><strong style="color:var(--cyan);">Conclusion:</strong> ${e.conclusion}</p>
              </div>
            </details>
          `
          )
          .join("");

  showModal(
    partObj.part,
    partObj.title,
    `
      <p style="margin-bottom:1rem; color:var(--text-silver);">${partObj.summary}</p>
      <div style="margin-bottom:1.25rem;">${expHtml}</div>
      ${
        partObj.pdfUrl
          ? `<div style="display:flex; gap:0.6rem; flex-wrap:wrap; border-top:1px solid rgba(200,212,230,0.2); padding-top:1rem;">
               <a href="${partObj.pdfUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">View Full PDF</a>
               <a href="${partObj.pdfUrl}" download class="btn btn-secondary btn-sm">Download PDF</a>
             </div>`
          : ""
      }
    `
  );
}

function renderBook2(selectedCategory) {
  const container = document.getElementById("book2Container");
  const filterWrap = document.getElementById("book2Filters");
  if (!container) return;

  const categories = ["ALL", ...new Set(SIDIBAY_DATA.book2.map((p) => p.category))];

  if (filterWrap) {
    filterWrap.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="btn btn-sm ${cat === selectedCategory ? "btn-primary" : "btn-secondary"}"
          onclick="renderBook2('${cat.replace(/'/g, "\\'")}')">
          ${cat}
        </button>
      `
      )
      .join("");
  }

   function renderBook3() {
  const container = document.getElementById("book3Container");
  if (!container) return;

  container.innerHTML = SIDIBAY_DATA.book3
    .map(
      (item, idx) => `
      <article class="glass-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
            <span class="card-id">${item.id} • ${item.ref}</span>
            ${getStatusBadge(item.status)}
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-text">${item.problem}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" onclick="openBook3Modal(${idx})">
          Read Troubleshooting Log →
        </button>
      </article>
    `
    )
    .join("");
}

function renderBook4() {
  const container = document.getElementById("book4Container");
  if (!container) return;

  container.innerHTML = SIDIBAY_DATA.book4
    .map(
      (idea, idx) => `
      <article class="glass-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
            <span class="card-id">${idea.id} • ${idea.date}</span>
            ${getStatusBadge(idea.status)}
          </div>
          <h3 class="card-title">${idea.title}</h3>
          <p class="card-text">${idea.solution}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" onclick="openBook4Modal(${idx})">
          Inspect Concept Notes →
        </button>
      </article>
    `
    )
    .join("");
}

function renderGallery() {
  const container = document.getElementById("galleryContainer");
  if (!container) return;

  container.innerHTML = SIDIBAY_DATA.gallery
    .map(
      (g) => `
      <article class="glass-card" style="padding: 1rem;">
        <img src="${g.image}" alt="${g.title}" loading="lazy"
          onerror="this.src='assets/images/logo.png'"
          style="width:100%; height:200px; object-fit:cover; border-radius:10px; margin-bottom:1rem; border:1px solid rgba(0,229,255,0.2);" />
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.4rem;">
          <span class="card-id">${g.category}</span>
          ${getStatusBadge(g.status)}
        </div>
        <h3 class="card-title" style="font-size:1.05rem;">${g.title}</h3>
        <p class="card-text" style="margin-bottom:0;">${g.caption}</p>
      </article>
    `
    )
    .join("");
}

function renderActivity() {
  const container = document.getElementById("activityContainer");
  if (!container) return;

  container.innerHTML = SIDIBAY_DATA.activity
    .map(
      (act) => `
      <article class="glass-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
            <span class="card-id">${act.updated}</span>
            ${getStatusBadge(act.status)}
          </div>
          <h3 class="card-title" style="font-size:1.05rem;">${act.area}</h3>
          <p class="card-text">${act.description}</p>
        </div>
        <a href="${act.targetSection}" class="btn btn-secondary btn-sm">Jump to Section →</a>
      </article>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   6. TECHNICAL RECORD MODAL & BRUSHED-SILVER IDENTIFICATION PLATES
   -------------------------------------------------------------------------- */
function initModalControls() {
  const modal = document.getElementById("recordModal");
  const closeBtn = document.getElementById("closeModalBtn");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.remove("open");
  });
}

function showModal(eyebrow, title, htmlContent) {
  document.getElementById("modalEyebrow").textContent = eyebrow;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = htmlContent;
  document.getElementById("recordModal").classList.add("open");
}

function openBook1Modal(idx) {
  const exp = SIDIBAY_DATA.book1[idx];
  showModal(
    `${exp.id} • ${exp.part}`,
    exp.title,
    `
      <div style="margin-bottom:1rem;">${getStatusBadge(exp.status)}</div>
      <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Aim:</strong> ${exp.aim}</p>
      <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Theory:</strong> ${exp.theory}</p>
      <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Materials Required:</strong> ${exp.materials}</p>
      <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Procedure:</strong> ${exp.procedure}</p>
      <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Observations:</strong> ${exp.observations}</p>
      <p style="margin-bottom:1.2rem;"><strong style="color:#fff;">Conclusion:</strong> ${exp.conclusion}</p>
      ${
        exp.pdfUrl
          ? `<a href="${exp.pdfUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Download Full Experiment PDF</a>`
          : ""
      }
    `
  );
}

function openBook2Modal(idx) {
  const p = SIDIBAY_DATA.book2[idx];
  showModal(
    `BOOK 2 • ${p.category}`,
    p.title,
    `
      <div class="id-plate">
        <div><strong>SIDIBAY ENGINEERING &amp; ROBOTICS</strong><br/>ID: <strong>${p.id}</strong> | MODEL: <strong>${p.modelCode}</strong></div>
        <div>REV: <strong>${p.revision}</strong><br/>STATUS: <strong>${p.status}</strong></div>
      </div>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Project Overview:</strong> ${p.summary}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Problem Addressed:</strong> ${p.problem || "Defined in initial concept specification; detailed engineering requirements under development."}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Mechanical Design:</strong> ${p.mechanicalDesign || "Pending CAD/sketch layout and dimensional sizing."}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Electronics &amp; Control:</strong> ${p.electronics || "Controller, sensor pinout, and power architecture scheduled for design stage."}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Testing &amp; Verification:</strong> ${p.testing || "No physical test results recorded yet (honest archive status)."}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Safety &amp; Engineering Review:</strong> ${p.safetyNotes || "Standard electrical, battery, and moving-part precautions apply prior to bench testing."}</p>
      <p><strong style="color:#fff;">Costing &amp; Sourcing:</strong> ${p.costing || "Component BOM and estimated costs to be logged prior to procurement."}</p>
    `
  );
}

function openBook3Modal(idx) {
  const f = SIDIBAY_DATA.book3[idx];
  showModal(
    `${f.id} • ${f.ref}`,
    f.title,
    `
      <div style="margin-bottom:1rem;">${getStatusBadge(f.status)}</div>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Problem Encountered:</strong> ${f.problem}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Root Cause Analysis:</strong> ${f.cause}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Corrective Action:</strong> ${f.action}</p>
      <p><strong style="color:#fff;">Engineering Lesson Learned:</strong> ${f.lesson}</p>
    `
  );
}

function openBook4Modal(idx) {
  const idea = SIDIBAY_DATA.book4[idx];
  showModal(
    `${idea.id} • RECORDED ${idea.date}`,
    idea.title,
    `
      <div style="margin-bottom:1rem;">${getStatusBadge(idea.status)}</div>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Problem / Opportunity:</strong> ${idea.problem}</p>
      <p style="margin-bottom:0.85rem;"><strong style="color:#fff;">Proposed Solution:</strong> ${idea.solution}</p>
      <p><strong style="color:#fff;">Core Engineering Principles:</strong> ${idea.principles}</p>
    `
  );
}

/* --------------------------------------------------------------------------
   7. SLIDING FOCUS WORDS IN HERO SECTION
   -------------------------------------------------------------------------- */
function initSlidingWords() {
  const el = document.getElementById("slidingWord");
  if (!el) return;

  const words = [
    "Mechanical Engineering",
    "Robotics & Automation",
    "Arduino & Embedded Systems",
    "Hydraulic Mechanisms",
    "Scientific Experimentation",
    "Prototype Development"
  ];
  let index = 0;

  setInterval(() => {
    el.classList.add("slide-out");
    setTimeout(() => {
      index = (index + 1) % words.length;
      el.textContent = words[index];
      el.classList.remove("slide-out");
    }, 420);
  }, 3000);
}

/* --------------------------------------------------------------------------
   8. SUBTLE SLOW-DRIFTING DUST PARTICLES
   -------------------------------------------------------------------------- */
function initDustParticles() {
  const canvas = document.getElementById("dustCanvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 28 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.6 + 0.6,
    dx: (Math.random() - 0.5) * 0.22,
    dy: -Math.random() * 0.25 - 0.08,
    alpha: Math.random() * 0.35 + 0.12
  }));

     function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.y < 0) p.y = h;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

  const filtered =
    selectedCategory === "ALL"
      ? SIDIBAY_DATA.book2
      : SIDIBAY_DATA.book2.filter((p) => p.category === selectedCategory);

  container.innerHTML = filtered
    .map((proj) => {
      const originalIndex = SIDIBAY_DATA.book2.findIndex((p) => p.id === proj.id);
      return `
        <article class="glass-card">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
              <span class="card-id">${proj.id} • ${proj.category}</span>
              ${getStatusBadge(proj.status)}
            </div>
            <h3 class="card-title">${proj.title}</h3>
            <p class="card-text">${proj.summary}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" onclick="openBook2Modal(${originalIndex})">
            View Full Log →
          </button>
        </article>
      `;
    })
    .join("");
}
