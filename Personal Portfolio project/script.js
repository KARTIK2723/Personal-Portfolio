// ===============================
// script.js — SPA Final (A1 icons) + Project Detail Pages
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("ps5-intro");
  const spaRoot = document.getElementById("spa-root");
  const sidebar = document.getElementById("spa-sidebar");
  const dock = document.querySelectorAll(".dock-icon[data-target]");
  const topNavButtons = document.querySelectorAll(".top-nav .nav-btn[data-target]");
  const pages = {
    home: document.getElementById("page-home"),
    about: document.getElementById("page-about"),
    projects: document.getElementById("page-projects"),
    contact: document.getElementById("page-contact")
  };

  // set year
  if (document.getElementById("year")) {
    document.getElementById("year").textContent = new Date().getFullYear();
  }

  /* Boot */
  const boot = document.getElementById("boot");
  if (boot) {
    setTimeout(() => {
      boot.classList.add("hidden");
      setTimeout(() => (boot.style.display = "none"), 900);
    }, 1100);
  }

  /* Theme toggle */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  try {
    const storedTheme = localStorage.getItem("ps_theme") || "dark";
    if (storedTheme === "light") root.setAttribute("data-theme", "light");
    const updateThemeIcon = () => { if (!themeToggle) return; themeToggle.textContent = root.getAttribute("data-theme") === "light" ? "☀️" : "🌙"; };
    updateThemeIcon();
    themeToggle?.addEventListener("click", () => {
      if (root.getAttribute("data-theme") === "light") { root.removeAttribute("data-theme"); localStorage.setItem("ps_theme","dark"); }
      else { root.setAttribute("data-theme","light"); localStorage.setItem("ps_theme","light"); }
      updateThemeIcon();
    });
  } catch(e){ /* ignore */ }

  /* Helpers */
  function hideAllPages() {
    Object.values(pages).forEach(p => {
      if (!p) return;
      p.classList.remove("active","slide-in","holo");
      p.setAttribute("hidden","true");
      p.style.zIndex = "";
      p.style.visibility = "";
    });
  }
  function showPageRaw(name) {
    const t = pages[name];
    if (!t) return;
    t.removeAttribute("hidden");
    requestAnimationFrame(() => t.classList.add("active"));
    updateSidebarActive(name);
  }
  function updateSidebarActive(name) {
    if (!sidebar) return;
    Array.from(sidebar.querySelectorAll(".side-btn")).forEach(btn => {
      btn.classList.toggle("active", btn.dataset.target === name);
    });
    // dock icons
    document.querySelectorAll(".dock-icon[data-target]").forEach(b => {
      b.classList.toggle("active", b.dataset.target === name);
    });
  }

  /* ---------------------------
       NEW FUNCTION ADDED HERE
     --------------------------- */
  function updateDockPosition(page) {
  const dockEl = document.querySelector(".dock");
  if (!dockEl) return;

  dockEl.classList.add("moving"); // disable clicks temporarily

  if (page === "projects" || page === "contact" || page === "about") {
    dockEl.style.left = "auto";
    dockEl.style.right = "18px";
    dockEl.style.bottom = "50%";
    dockEl.style.transform = "translateY(50%)";
    dockEl.style.flexDirection = "column";
  } else {
    dockEl.style.right = "auto";
    dockEl.style.left = "50%";
    dockEl.style.bottom = "28px";
    dockEl.style.transform = "translateX(-50%)";
    dockEl.style.flexDirection = "row";
  }

  // remove lock after transition
  setTimeout(() => dockEl.classList.remove("moving"), 400);
}


  /* Transitions: crumble and curtain */
  function runCrumbleTransition(onComplete) {
    const current = document.querySelector(".spa-page.active");
    if (!current) { onComplete && onComplete(); return; }
    const rect = current.getBoundingClientRect();
    const rows = Math.min(12, Math.max(6, Math.floor(rect.height / 60)));
    const wrap = document.createElement("div");
    wrap.className = "crumble-helper";
    wrap.style.position = "fixed";
    wrap.style.left = rect.left + "px";
    wrap.style.top = rect.top + "px";
    wrap.style.width = rect.width + "px";
    wrap.style.height = rect.height + "px";
    wrap.style.zIndex = 80;
    document.body.appendChild(wrap);

    for (let i=0;i<rows;i++){
      const row = document.createElement("div");
      row.style.height = (rect.height/rows) + "px";
      row.style.overflow = "hidden";
      row.style.position = "relative";
      row.style.transition = `transform 900ms cubic-bezier(.2,.9,.2,1) ${i*35}ms, opacity 900ms ease ${i*35}ms`;

      const clone = current.cloneNode(true);
      clone.style.position = "absolute";
      clone.style.left = "0";
      clone.style.top = -(i*(rect.height/rows)) + "px";
      clone.style.width = rect.width + "px";
      clone.style.margin = "0";
      row.appendChild(clone);
      wrap.appendChild(row);
    }

    current.classList.remove("active");
    current.style.visibility = "hidden";

    Array.from(wrap.children).forEach((r, idx) => {
      setTimeout(() => {
        const rotate = (Math.random()*28)-14;
        r.style.transform = `translateY(${rect.height/rows + 80}px) rotate(${rotate}deg)`;
        r.style.opacity = "0";
      }, idx*45 + Math.random()*120);
    });

    setTimeout(() => {
      wrap.remove();
      current.style.visibility = "";
      onComplete && onComplete();
    }, 1400);
  }

  function runCurtainTransition(onReveal) {
    const curtain = document.createElement("div");
    curtain.className = "curtain-wrap";
    const bars = 10;
    for (let i=0;i<bars;i++){
      const b = document.createElement("div");
      b.className = "curtain-bar";
      curtain.appendChild(b);
    }
    document.body.appendChild(curtain);
    requestAnimationFrame(() => curtain.classList.add("curtain-open"));
    setTimeout(() => {
      onReveal && onReveal();
      setTimeout(() => {
        curtain.classList.remove("curtain-open");
        setTimeout(()=> curtain.remove(), 900);
      }, 80);
    }, 900);
  }

  /* Router: showPage */
  function showPage(name) {
    if (!pages[name]) return;
    const current = document.querySelector(".spa-page.active");

    if (name === "home") {
      if (current && current !== pages.home) {
        runCrumbleTransition(() => {
          hideAllPages();
          showPageRaw("home");
          updateDockPosition("home");   // added
        });
        return;
      }
      hideAllPages();
      showPageRaw("home");
      updateDockPosition("home");       // added
      return;
    }

    if (name === "projects") {
      runCurtainTransition(() => {
        hideAllPages();
        showPageRaw("projects");
        updateDockPosition("projects"); // added
      });
      return;
    }

    if (name === "about") {
    hideAllPages();

    const t = pages.about;
    if (!t) return;

    // STOP any auto-redirects or ghost clicks
    setTimeout(() => {
        if (!t.classList.contains("active")) return;
    }, 50);

    t.removeAttribute("hidden");

    // ensure page becomes visible and stays visible
    t.style.opacity = "1";
    t.style.visibility = "visible";

    requestAnimationFrame(() => t.classList.add("active"));

    updateSidebarActive("about");
    updateDockPosition("about");
    return;
}



    if (name === "contact") {
      hideAllPages();
      const t = pages.contact;
      if (!t) return;
      t.removeAttribute("hidden");
      t.classList.add("holo");
      requestAnimationFrame(()=> t.classList.add("active"));
      updateSidebarActive("contact");
      updateDockPosition("contact");    // added
      return;
    }

    hideAllPages();
    showPageRaw(name);
    updateDockPosition(name);           // added
  }

  /* Sidebar clicks */
  sidebar?.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".side-btn");
    if (!btn) return;
    const target = btn.dataset.target;
    if (!target) return;
    showPage(target);
  });

  /* Dock clicks */
  document.querySelectorAll(".dock-icon[data-target]").forEach(btn => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.target;
      showPage(t);
    });
  });

  /* top nav */
  topNavButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.target;
      if (!t) return;
      revealSPA();
      setTimeout(()=> showPage(t), 260);
    });
  });

  /* in-page links */
  

  /* Intro handling */
  function revealSPA() {
    if (intro) intro.classList.add("hide");
    setTimeout(()=> {
      hideAllPages();
      showPageRaw("home");
      updateDockPosition("home"); // added
    }, 420);
  }

  if (intro) {
    const autoReveal = setTimeout(revealSPA, 2600);
    intro.addEventListener("click", () => { clearTimeout(autoReveal); revealSPA(); }, { once:true });
    intro.addEventListener("keydown", (e)=> { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); clearTimeout(autoReveal); revealSPA(); }});
  } else {
    hideAllPages();
  }

  /* ---------------------------
     Project Detail Pages Logic
     --------------------------- */

  // Projects metadata — extend this object as you add projects.
  const projectsData = {
    wipewell: {
      id: "wipewell",
      title: "WipeWell Store",
      image: "assets/projects/wipewell.png",
      short: "Responsive e-commerce front-end with filtering and polished UI.",
      long: `WipeWell Store is a modern, responsive storefront built with accessibility and performance in mind. Features include category filters, accessible forms, mobile-first layout, and a lightweight state management approach. I implemented pixel-accurate design, keyboard navigation, and graceful image loading.`,
      tech: ["HTML","CSS","JavaScript"],
      live: "#",
      code: "#"
    },
    farmsmart: {
      id: "farmsmart",
      title: "Farm Smart",
      image: "assets/projects/farmsmart.png",
      short: "Crops recommendations based on soil type & pH.",
      long: `Farm Smart helps small farmers pick suitable crops by evaluating soil type and pH levels. It includes a simple input-driven recommendation engine, a friendly UI, and short guidance on adjusting soil chemistry. Built with progressive enhancement in mind.`,
      tech: ["HTML","CSS","JavaScript"],
      live: "#",
      code: "#"
    },
    jobfinder: {
      id: "jobfinder",
      title: "JobFinder AI",
      image: "assets/projects/jobfinder.png",
      short: "Smart job search platform with AI recommendations.",
      long: `JobFinder AI is a prototype for a job discovery experience powered by filterable listings, saved jobs and AI-driven matching. The demo showcases search UX patterns, pagination and light client-side caching for fast results.`,
      tech: ["HTML","CSS","JavaScript","API"],
      live: "#",
      code: "#"
    },
    chatsphere: {
      id: "chatsphere",
      title: "ChatSphere",
      image: "assets/projects/chatsphere.png",
      short: "Real-time chat with typing indicators and presence.",
      long: `ChatSphere is a realtime chat demo implementing presence, typing indicators and a smooth message flow. It demonstrates using WebSockets / Firebase for presence and message sync, and shows a small, focused UI for conversations.`,
      tech: ["JavaScript","Firebase","WebSockets"],
      live: "#",
      code: "#"
    },
    evreserve: {
      id: "evreserve",
      title: "EV Reserve Bunk",
      image: "assets/projects/evreserve.png",
      short: "Reserve EV charging slots and pay seamlessly.",
      long: `EV Reserve Bunk aims to make electric vehicle charging simple — reserve a slot, view station details, handle payments and display live availability. The prototype integrates maps, booking flows, and user account management.`,
      tech: ["React","Firebase","Stripe"],
      live: "#",
      code: "#"
    },
    supermall: {
      id: "supermall",
      title: "SuperMall Management",
      image: "assets/projects/supermall.png",
      short: "Admin panel for mall operations and store management.",
      long: `SuperMall Management is an admin dashboard for mall operators: tenant management, floor maps, sales reports, and announcements. Focused on dashboards, charts and role-based access control.`,
      tech: ["React","Node","SQL"],
      live: "#",
      code: "#"
    }
  };

  // Keep track of open detail overlay element (if any)
  let activeDetailEl = null;

  // Create detail overlay DOM
  function createProjectDetailDOM(p) {
    // wrapper
    const wrap = document.createElement("div");
    wrap.className = "project-detail-overlay";
    // basic inline styles for overlay + slide animation (keeps us independent of CSS changes)
    Object.assign(wrap.style, {
      position: "fixed",
      inset: "0",
      zIndex: 200,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(180deg, rgba(2,8,20,0.85), rgba(2,8,20,0.92))",
      backdropFilter: "blur(8px)",
      opacity: "0",
      transform: "translateX(18px)",
      transition: "opacity .42s ease, transform .42s cubic-bezier(.2,.9,.2,1)"
    });

    // content card
    const card = document.createElement("div");
    card.className = "project-detail-card";
    Object.assign(card.style, {
      width: "min(1100px, 94vw)",
      maxHeight: "86vh",
      overflow: "auto",
      borderRadius: "14px",
      padding: "22px",
      background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
      border: "1px solid rgba(255,255,255,0.04)",
      boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
      color: "var(--text)"
    });

    // header row (title + close)
    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.justifyContent = "space-between";
    header.style.alignItems = "center";
    header.style.gap = "12px";
    const title = document.createElement("h2");
    title.textContent = p.title;
    title.style.margin = "0";
    title.style.fontSize = "1.5rem";
    title.style.color = "var(--accent)";
    const closeBtn = document.createElement("button");
    closeBtn.innerHTML = "✕";
    Object.assign(closeBtn.style, {
      background: "transparent",
      border: "0",
      color: "var(--muted)",
      fontSize: "1.2rem",
      cursor: "pointer",
      padding: "8px 10px",
      borderRadius: "8px"
    });

    header.appendChild(title);
    header.appendChild(closeBtn);

    // body layout: left image, right content
    const body = document.createElement("div");
    body.style.display = "flex";
    body.style.gap = "18px";
    body.style.marginTop = "14px";
    body.style.alignItems = "flex-start";
    body.style.flexWrap = "wrap";

    const left = document.createElement("div");
    left.style.flex = "0 0 360px";
    left.style.minWidth = "260px";
    left.style.maxWidth = "40%";

    const img = document.createElement("img");
    img.src = p.image || "";
    img.alt = p.title;
    img.style.width = "100%";
    img.style.borderRadius = "10px";
    img.style.objectFit = "cover";
    img.style.boxShadow = "0 12px 36px rgba(0,0,0,0.5)";

    left.appendChild(img);

    const right = document.createElement("div");
    right.style.flex = "1 1 420px";
    right.style.minWidth = "260px";

    const short = document.createElement("p");
    short.textContent = p.short;
    short.style.color = "var(--muted)";
    short.style.marginTop = "4px";

    const long = document.createElement("p");
    long.textContent = p.long;
    long.style.marginTop = "12px";
    long.style.color = "var(--text)";
    long.style.lineHeight = "1.5";

    // tech badges
    const techWrap = document.createElement("div");
    techWrap.style.display = "flex";
    techWrap.style.gap = "8px";
    techWrap.style.flexWrap = "wrap";
    techWrap.style.marginTop = "12px";
    (p.tech || []).forEach(t => {
      const sp = document.createElement("span");
      sp.textContent = t;
      Object.assign(sp.style, {
        background: "rgba(255,255,255,0.03)",
        padding: "6px 8px",
        borderRadius: "8px",
        color: "var(--muted)",
        fontSize: "0.85rem"
      });
      techWrap.appendChild(sp);
    });

    // CTA buttons
    const ctas = document.createElement("div");
    ctas.style.display = "flex";
    ctas.style.gap = "10px";
    ctas.style.marginTop = "16px";

    if (p.live) {
      const live = document.createElement("a");
      live.href = p.live;
      live.target = "_blank";
      live.rel = "noopener";
      live.textContent = "View Live";
      Object.assign(live.style, {
        padding: "10px 12px", borderRadius: "10px", fontWeight: "700", background: "linear-gradient(90deg,#38b6ff,#7ee0ff)", color: "#041226", textDecoration: "none"
      });
      ctas.appendChild(live);
    }

    if (p.code) {
      const code = document.createElement("a");
      code.href = p.code;
      code.target = "_blank";
      code.rel = "noopener";
      code.textContent = "View Code";
      Object.assign(code.style, {
        padding: "10px 12px", borderRadius: "10px", fontWeight: "700", border: "1px solid rgba(255,255,255,0.06)", color: "var(--text)", textDecoration: "none", background: "transparent"
      });
      ctas.appendChild(code);
    }

    right.appendChild(short);
    right.appendChild(techWrap);
    right.appendChild(long);
    right.appendChild(ctas);

    body.appendChild(left);
    body.appendChild(right);

    // append pieces
    card.appendChild(header);
    card.appendChild(body);
    wrap.appendChild(card);

    // focus trap: allow keyboard close
    closeBtn.addEventListener("click", () => closeProjectDetail(wrap));
    wrap.addEventListener("click", (ev) => {
      if (ev.target === wrap) closeProjectDetail(wrap); // click outside card closes
    });
    // Esc key closes
    function escHandler(e) {
      if (e.key === "Escape") {
        closeProjectDetail(wrap);
      }
    }
    document.addEventListener("keydown", escHandler);

    // attach cleanup to wrap so we can remove the key listener later
    wrap._cleanup = () => {
      document.removeEventListener("keydown", escHandler);
    };

    return wrap;
  }

  function showProjectDetail(id) {
    const p = projectsData[id];
    if (!p) return;
    // if already open, ignore
    if (activeDetailEl) {
      // if the same, do nothing, otherwise close current and open new
      if (activeDetailEl.dataset?.projectId === id) return;
      closeProjectDetail(activeDetailEl, () => {
        _open();
      });
      return;
    }
    _open();

    function _open() {
      const el = createProjectDetailDOM(p);
      el.dataset.projectId = id;
      document.body.appendChild(el);
      // force reflow then animate
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateX(0)";
      });
      activeDetailEl = el;
      // update dock position to right-column (keeps UI stable)
      updateDockPosition("projects");
    }
  }

  function closeProjectDetail(el, cb) {
    if (!el) return cb && cb();
    // animate out
    el.style.opacity = "0";
    el.style.transform = "translateX(18px)";
    // cleanup key listener
    if (typeof el._cleanup === "function") el._cleanup();
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
      if (activeDetailEl === el) activeDetailEl = null;
      cb && cb();
    }, 420);
  }

  /* Projects grid click behavior (updated) */
  document.querySelectorAll(".project-card[data-project]").forEach(card => {
    card.addEventListener("click", (ev) => {
      const id = card.dataset.project;
      if (!id) {
        // fallback to showing projects page
        showPage("projects");
        card.animate([{ transform:"scale(1)" }, { transform:"scale(1.03)" }, { transform:"scale(1)" }], { duration:420 });
        return;
      }
      // open the project's detail page
      showProjectDetail(id);

      // little press animation
      card.animate([{ transform:"scale(1)" }, { transform:"scale(0.985)" }, { transform:"scale(1)" }], { duration:240 });
    });
  });

  /* Close any open detail if SPA page changes (keeps UX clean) */
  const originalShowPage = showPage;
  // we won't overwrite showPage, instead wrap updateSidebarActive and hideAllPages behavior:
  const originalHideAll = hideAllPages;
  // intercept hideAllPages to close detail
  window._spaCloseDetailIfOpen = function() {
    if (activeDetailEl) closeProjectDetail(activeDetailEl);
  };
  // whenever showPage is called from anywhere, ensure we close detail first
  const _origShowPageRef = showPage;
  showPage = function(name) {
    if (activeDetailEl) closeProjectDetail(activeDetailEl, () => {
      _origShowPageRef(name);
    });
    else {
      _origShowPageRef(name);
    }
  };

  /* init aurora */
  if (typeof initAurora === "function") initAurora();

}); // DOMContentLoaded

/* Aurora canvas (same as earlier) */
function initAurora() {
  const c = document.getElementById("aurora-canvas");
  if (!c) return;
  const ctx = c.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  let W = innerWidth, H = innerHeight;
  const resize = () => {
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    c.style.width = W + "px"; c.style.height = H + "px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  resize(); window.addEventListener("resize", resize);

  const layers = [];
  for (let i=0;i<4;i++){
    layers.push({ offset: Math.random()*1000, speed: 0.2 + i*0.05, amplitude: 18 + i*10, frequency: 0.002 + i*0.001, hue: 200 - i*12 });
  }

  function frame(t=0){
    ctx.clearRect(0,0,W,H);
    const g = ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#07122a'); g.addColorStop(1,'#021019');
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);

    layers.forEach((L, idx) => {
      L.offset += L.speed;
      ctx.beginPath();
      const amp = L.amplitude;
      for (let x=0;x<=W;x+=8){
        const y = H*0.2 + Math.sin((x*L.frequency)+L.offset*0.01) * amp + Math.sin(t*0.0006 + idx) * 6;
        if (x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath();
      const grad = ctx.createLinearGradient(0,0,0,H);
      grad.addColorStop(0, `hsla(${L.hue},80%,60%,${0.06})`);
      grad.addColorStop(1, `hsla(${L.hue+30},80%,40%,0)`);
      ctx.fillStyle = grad; ctx.fill();
    });

    for (let i=0;i<30;i++){
      ctx.fillStyle = `rgba(255,255,255,${0.002 + (i%6)*0.003})`;
      const sx = (i*73 + (t*0.02)) % W;
      const sy = (i*53 + (t*0.01)) % H * 0.6;
      ctx.fillRect(sx, sy, 1, 1);
    }

    requestAnimationFrame(frame);
  }
  frame();
}

/* Smooth Reveal on Scroll (projects) */
const cards = document.querySelectorAll(".project-card");

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
      }
    });
  },
  { threshold: 0.15 }
);

cards.forEach((card) => obs.observe(card));
