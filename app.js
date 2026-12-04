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

document.addEventListener("DOMContentLoaded", () => {
  initIntroScreen();
  initNavigationAndScrollSpy();
  initBackToTop();
  renderAllArchiveSections();
  initModalControls();
  initSlidingWords();
  initDustParticles();
  initLiveRevealChoreography();
});

/* --------------------------------------------------------------------------
   1. CINEMATIC STARTUP SCREEN (~6 SECONDS, ONCE PER SESSION)
   -------------------------------------------------------------------------- */
function initIntroScreen() {
  const introScreen = document.getElementById("introScreen");
  const skipBtn = document.getElementById("skipIntroBtn");
  const homeSec = document.getElementById("home");
  if (!introScreen) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alreadyShown = sessionStorage.getItem("sidibay_intro_seen") === "true";

  const hideIntro = () => {
    introScreen.classList.add("hidden");
    sessionStorage.setItem("sidibay_intro_seen", "true");
    if (homeSec) {
      setTimeout(() => homeSec.classList.add("is-visible"), 150);
    }
  };

  if (alreadyShown || prefersReducedMotion) {
    introScreen.style.display = "none";
    if (homeSec) homeSec.classList.add("is-visible");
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
    latestEl.textContent = "ARCHIVE STATUS: Experiments 01–25 Documented (Part 1 & Part 2)";
  }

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

  if (photoWrap) {
    const photos = [
      { src: "assets/images/bg-1.jpg", title: "Workshop Bench & Mechanical Prototypes" },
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

window.enlargeExperimentPhoto = function(src, caption) {
  showModal(
    "SCIENTIFIC PHOTOGRAPHY GALLERY",
    caption,
    `<img src="${src}" alt="${caption}" style="width:100%; max-height:70vh; object-fit:contain; border-radius:12px; border:1px solid rgba(0,229,255,0.3); background:#040914;" />`
  );
};

window.openBook1Modal = function(idx) {
  const partObj = SIDIBAY_DATA.book1[idx];
  if (!partObj) return;

  const exps = partObj.experiments || [];
  const expHtml =
    exps.length === 0
      ? `<p style="color:var(--text-silver); margin:1rem 0;">Future experiments beginning with Experiment 26 are planned and will be documented here as they are developed.</p>`
      : exps
          .map(
            (e) => `
            <article style="background:rgba(4,10,24,0.68); border:1px solid rgba(0,229,255,0.22); border-radius:12px; padding:1rem 1.15rem; margin-bottom:0.85rem;">
              <div style="display:flex; align-items:baseline; gap:0.65rem; margin-bottom:0.4rem;">
                <span class="card-id" style="font-size:0.82rem; font-weight:700;">EXP ${e.num}</span>
                <h4 style="color:#fff; font-size:1.02rem; font-weight:700; margin:0;">${e.title}</h4>
              </div>
              <p style="color:var(--text-silver); font-size:0.92rem; line-height:1.6; margin:0;">${e.summary}</p>
            </article>
          `
          )
          .join("");

  showModal(
    partObj.part,
    partObj.title,
    `
      <p style="margin-bottom:1.15rem; color:var(--text-silver);">${partObj.summary}</p>
      <div>${expHtml}</div>
    `
  );
};

let book2CurrentCategory = "ALL";

function renderBook2(selectedCategory) {
  if (selectedCategory) book2CurrentCategory = selectedCategory;
  const container = document.getElementById("book2Container");
  const filterWrap = document.getElementById("book2Filters");
  if (!container) return;

  const categories = ["ALL", ...new Set(SIDIBAY_DATA.book2.map((p) => p.category))];

  if (filterWrap) {
    filterWrap.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="btn btn-sm ${cat === book2CurrentCategory ? "btn-primary" : "btn-secondary"}"
          onclick="renderBook2('${cat.replace(/'/g, "\\'")}')">
          ${cat}
        </button>
      `
      )
      .join("");
  }

  const filtered =
    book2CurrentCategory === "ALL"
      ? SIDIBAY_DATA.book2
      : SIDIBAY_DATA.book2.filter((p) => p.category === book2CurrentCategory);

  container.innerHTML = filtered
    .map((proj) => {
      const originalIndex = SIDIBAY_DATA.book2.findIndex((p) => p.id === proj.id);
      const subject = encodeURIComponent(`Project Inquiry: ${proj.id} — ${proj.title}`);
      return `
        <article class="glass-card">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
              <span class="card-id">${proj.id} • ${proj.modelCode}</span>
              ${getStatusBadge(proj.status)}
            </div>
            <h3 class="card-title">${proj.title}</h3>
            <p class="card-text">${proj.summary}</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:auto;">
            <button type="button" class="btn btn-primary btn-sm" onclick="openBook2Modal(${originalIndex})">
              Inspect Specs →
            </button>
            <a href="mailto:osmansidibay6@://gmail.com{subject}" class="btn btn-secondary btn-sm">
              Inquire
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

let book3CurrentStatus = "ALL";

function getBook3StatusBadge(status) {
  const clean = (status || "UNDER INVESTIGATION").toUpperCase();
  const colors = {
    "IMPROVED": "background:rgba(16,185,129,0.16); color:#6ee7b7; border:1px solid rgba(16,185,129,0.42);",
    "RETESTING": "background:rgba(0,229,255,0.14); color:var(--cyan); border:1px solid rgba(0,229,255,0.42);",
    "UNDER INVESTIGATION": "background:rgba(30,144,255,0.16); color:#6bb8ff; border:1px solid rgba(30,144,255,0.42);",
    "UNRESOLVED": "background:rgba(200,212,230,0.12); color:var(--text-silver); border:1px solid rgba(200,212,230,0.32);"
  };
  const style = colors[clean] || colors["UNDER INVESTIGATION"];
  return `<span class="status-badge" style="${style}">${clean}</span>`;
}

function renderBook3(selectedStatus) {
  if (selectedStatus) book3CurrentStatus = selectedStatus;
  const container = document.getElementById("book3Container");
  const filterWrap = document.getElementById("book3Filters");
  if (!container || !SIDIBAY_DATA.book3) return;

  const statuses = ["ALL", "IMPROVED", "RETESTING", "UNDER INVESTIGATION", "UNRESOLVED"];
  if (filterWrap) {
    filterWrap.innerHTML = statuses
      .map(
        (st) => `
        <button type="button" class="btn btn-sm ${st === book3CurrentStatus ? "btn-primary" : "btn-secondary"}"
          onclick="renderBook3('${st}')">
          ${st === "ALL" ? "All Records" : st}
        </button>
      `
      )
      .join("");
  }

  const filtered =
    book3CurrentStatus === "ALL"
      ? SIDIBAY_DATA.book3
      : SIDIBAY_DATA.book3.filter((item) => item.status.toUpperCase() === book3CurrentStatus);

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color:var(--text-silver); grid-column:1/-1;">No records currently logged under "${book3CurrentStatus}".</p>`;
    return;
  }

  container.innerHTML = filtered
    .map((item) => {
      const originalIndex = SIDIBAY_DATA.book3.findIndex((x) => x.id === item.id);
      return `
        <article class="glass-card">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
              <span class="card-id">${item.id} • ${item.category}</span>
              ${getBook3StatusBadge(item.status)}
            </div>
            <h3 class="card-title">${item.title}</h3>
            <p style="font-size:0.78rem; color:var(--cyan); font-family:var(--font-mono); margin-bottom:0.5rem;">${item.project}</p>
            <p class="card-text">${item.problem}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" onclick="openBook3Modal(${originalIndex})">
            View Record →
          </button>
        </article>
      `;
    })
    .join("");
}

window.openBook3Modal = function(idx) {
  const f = SIDIBAY_DATA.book3[idx];
  if (!f) return;

  showModal(
    `${f.id} • ${f.category}`,
    f.title,
    `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.1rem;">
        <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--cyan);">${f.project}</span>
        ${getBook3StatusBadge(f.status)}
      </div>

      ${
        f.photo
          ? `<div style="margin-bottom:1.1rem;">
               <img src="${f.photo}" alt="${f.title}" style="width:100%; max-height:240px; object-fit:cover; border-radius:10px; border:1px solid rgba(0,229,255,0.3);" />
             </div>`
          : ""
      }

      <div style="background:rgba(4,10,24,0.65); border:1px solid rgba(0,229,255,0.22); border-radius:10px; padding:0.9rem 1rem; margin-bottom:0.85rem;">
        <p style="margin-bottom:0.6rem;"><strong style="color:var(--cyan);">1. Problem Description:</strong> ${f.problem}</p>
        <p style="margin-bottom:0;"><strong style="color:var(--cyan);">2. Cause &amp; Investigation:</strong> ${f.cause}</p>
      </div>

      <div style="background:rgba(4,10,24,0.65); border:1px solid rgba(0,229,255,0.22); border-radius:10px; padding:0.9rem 1rem; margin-bottom:0.85rem;">
        <p style="margin-bottom:0.6rem;"><strong style="color:#6ee7b7;">3. Solution Applied:</strong> ${f.action}</p>
        <p style="margin-bottom:0;"><strong style="color:#6ee7b7;">4. Before &amp; After Design Evolution:</strong> ${f.improvement || "Iterative revision documented."}</p>
      </div>

      <div style="background:rgba(4,10,24,0.65); border:1px solid rgba(0,229,255,0.22); border-radius:10px; padding:0.9rem 1rem;">
        <p style="margin-bottom:0.6rem;"><strong style="color:#fff;">5. Testing &amp; Final Outcome:</strong> ${f.outcome || "Ongoing verification."}</p>
        <p style="margin-bottom:0;"><strong style="color:#fff;">6. Lesson Learned:</strong> ${f.lesson}</p>
      </div>
    `
  );
};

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

window.switchBook2Tab = function(tabName) {
  document.querySelectorAll(".b2-tab-panel").forEach((el) => {
    el.style.display = el.dataset.tab === tabName ? "block" : "none";
  });
  document.querySelectorAll(".b2-tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.className = `btn btn-sm b2-tab-btn ${active ? "btn-primary" : "btn-secondary"}`;
  });
};

function openBook2Modal(idx) {
  const p = SIDIBAY_DATA.book2[idx];
  const stages = ["1. CONCEPT", "2. RESEARCH", "3. DESIGN", "4. PROTOTYPE", "5. TESTING", "6. REVIEW", "7. RELEASE"];
  const activeStep =
    p.status === "CONCEPT" ? 0 :
    p.status === "IN PROGRESS" ? 3 :
    p.status === "TESTING" ? 4 : 6;

  const lifecycleHtml = stages
    .map((st, i) => {
      const done = i <= activeStep;
      return `<span style="font-family:var(--font-mono); font-size:0.68rem; padding:0.25rem 0.55rem; border-radius:6px; border:1px solid ${done ? "var(--cyan)" : "rgba(200,212,230,0.2)"}; background:${done ? "rgba(0,229,255,0.14)" : "transparent"}; color:${done ? "#fff" : "var(--text-muted)"};">${st}</span>`;
    })
    .join("");

  const subject = encodeURIComponent(`Project Collaboration / Inquiry: ${p.id} — ${p.title}`);

  showModal(
    `BOOK 2 • ${p.category}`,
    p.title,
    `
      <div class="id-plate">
        <div><strong>SIDIBAY ENGINEERING &amp; ROBOTICS</strong><br/>ID: <strong>${p.id}</strong> | MODEL: <strong>${p.modelCode}</strong></div>
        <div>REV: <strong>${p.revision}</strong><br/>STATUS: <strong>${p.status}</strong></div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.35rem; margin-bottom:1.1rem;">
        ${lifecycleHtml}
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-bottom:1.1rem; border-bottom:1px solid rgba(200,212,230,0.2); padding-bottom:0.75rem;">
        <button type="button" class="btn btn-primary btn-sm" onclick="openInquiryModal('${p.id}', '${p.title.replace(/'/g, "\\'")}')">Inquire / Collaborate on ${p.id} →</button>
        <button type="button" class="btn btn-secondary btn-sm b2-tab-btn" data-tab="engineering" onclick="switchBook2Tab('engineering')">Mechanical &amp; Electronics</button>
        <button type="button" class="btn btn-secondary btn-sm b2-tab-btn" data-tab="testing" onclick="switchBook2Tab('testing')">Testing &amp; Safety</button>
        <button type="button" class="btn btn-secondary btn-sm b2-tab-btn" data-tab="costing" onclick="switchBook2Tab('costing')">Costing &amp; Inquiry</button>
      </div>

      <div class="b2-tab-panel" data-tab="overview" style="display:block;">
        <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Project Overview:</strong> ${p.summary}</p>
        <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Problem Addressed:</strong> ${p.problem || "Defined in initial concept specification; detailed requirements under development."}</p>
        <p><strong style="color:#fff;">Current Lifecycle Stage:</strong> ${p.status} (Honest archive status — not a commercial off-the-shelf unit).</p>
      </div>

      <div class="b2-tab-panel" data-tab="engineering" style="display:none;">
        <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Mechanical Design:</strong> ${p.mechanicalDesign || "Pending CAD/sketch layout and dimensional sizing."}</p>
        <p><strong style="color:#fff;">Electronics &amp; Control:</strong> ${p.electronics || "Controller, sensor pinout, and power architecture scheduled for design stage."}</p>
      </div>

      <div class="b2-tab-panel" data-tab="testing" style="display:none;">
        <p style="margin-bottom:0.8rem;"><strong style="color:#fff;">Testing &amp; Verification:</strong> ${p.testing || "No physical test results recorded yet (honest archive status)."}</p>
        <p><strong style="color:#fff;">Safety &amp; Engineering Review:</strong> ${p.safetyNotes || "Standard electrical, battery, and moving-part precautions apply prior to bench testing."}</p>
      </div>

      <div class="b2-tab-panel" data-tab="costing" style="display:none;">
        <p style="margin-bottom:1rem;"><strong style="color:#fff;">Costing &amp; Sourcing:</strong> ${p.costing || "Component BOM and estimated costs to be logged prior to procurement."}</p>
        <a href="mailto:osmansidibay6@://gmail.com{subject}" class="btn btn-primary btn-sm">Inquire / Collaborate on ${p.id} →</a>
      </div>
    `
  );
}

window.openBook3Modal = function(idx) {
  const f = SIDIBAY_DATA.book3[idx];
  if (!f) return;

  showModal(
    `${f.id} • ${f.category}`,
    f.title,
    `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.1rem;">
        <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--cyan);">${f.project}</span>
        ${getBook3StatusBadge(f.status)}
      </div>

      ${
        f.photo
          ? `<div style="margin-bottom:1.1rem;">
               <img src="${f.photo}" alt="${f.title}" style="width:100%; max-height:240px; object-fit:cover; border-radius:10px; border:1px solid rgba(0,229,255,0.3);" />
             </div>`
          : ""
      }

      <div style="background:rgba(4,10,24,0.65); border:1px solid rgba(0,229,255,0.22); border-radius:10px; padding:0.9rem 1rem; margin-bottom:0.85rem;">
        <p style="margin-bottom:0.6rem;"><strong style="color:var(--cyan);">1. Problem Description:</strong> ${f.problem}</p>
        <p style="margin-bottom:0;"><strong style="color:var(--cyan);">2. Cause &amp; Investigation:</strong> ${f.cause}</p>
      </div>

      <div style="background:rgba(4,10,24,0.65); border:1px solid rgba(0,229,255,0.22); border-radius:10px; padding:0.9rem 1rem; margin-bottom:0.85rem;">
        <p style="margin-bottom:0.6rem;"><strong style="color:#6ee7b7;">3. Solution Applied:</strong> ${f.action}</p>
        <p style="margin-bottom:0;"><strong style="color:#6ee7b7;">4. Before &amp; After Design Evolution:</strong> ${f.improvement || "Iterative revision documented."}</p>
      </div>

      <div style="background:rgba(4,10,24,0.65); border:1px solid rgba(0,229,255,0.22); border-radius:10px; padding:0.9rem 1rem;">
        <p style="margin-bottom:0.6rem;"><strong style="color:#fff;">5. Testing &amp; Final Outcome:</strong> ${f.outcome || "Ongoing verification."}</p>
        <p style="margin-bottom:0;"><strong style="color:#fff;">6. Lesson Learned:</strong> ${f.lesson}</p>
      </div>
    `
  );
};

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
    "Arduino & Systems",
    "Hydraulic Mechanisms",
    "Scientific Experiments",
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

/* --------------------------------------------------------------------------
   9. LIVE PAGE ASSEMBLY, TIMELINE CONNECTORS & SCROLL CHOREOGRAPHY
   -------------------------------------------------------------------------- */
function initLiveRevealChoreography() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const sections = Array.from(document.querySelectorAll("main section"));
  sections.forEach((sec, index) => {
    if (sec.id !== "home") sec.classList.add("reveal-section");

    if (index < sections.length - 1 && !sec.nextElementSibling?.classList.contains("section-connector")) {
      const connector = document.createElement("div");
      connector.className = "section-connector reveal-card";
      connector.setAttribute("aria-hidden", "true");
      connector.innerHTML = `<span class="connector-node"></span><span class="connector-stem"></span>`;
      sec.insertAdjacentElement("afterend", connector);
    }
  });

  const cards = document.querySelectorAll(".glass-card, .section-connector");
  cards.forEach((card, idx) => {
    card.classList.add("reveal-card");
    card.style.transitionDelay = `${(idx % 4) * 75}ms`;
  });

  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  cards.forEach((c) => cardObserver.observe(c));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else if (entry.target.id !== "home") {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0.08 }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));
}
