(() => {
  // Light / Dark theme switcher (shared across all routes, dark default, persisted under axion-theme-v3).
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const applyTheme = (theme: 'light' | 'dark') => {
      document.documentElement.setAttribute('data-theme', theme);
      themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    };
    const initial = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(initial);
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('axion-theme-v3', next); } catch {}
    });
  }

  const header = document.querySelector<HTMLElement>('.tg');
  const toggle = header?.querySelector<HTMLButtonElement>('.tgl');
  if (!header || !toggle) return;
  const menuButtons = [...header.querySelectorAll<HTMLButtonElement>('.tgl, .tgitem > button')];
  let hoverOpened: HTMLButtonElement | null = null;
  let closeTimer: number | null = null;
  function clearCloseTimer() {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  }
  function setExpanded(button: HTMLButtonElement, expanded: boolean) {
    button.setAttribute('aria-expanded', String(expanded));
    button.closest('.tgitem')?.classList.toggle('is-open', expanded);
  }
  function close(except?: Element) {
    clearCloseTimer();
    for (const button of menuButtons) {
      if (button !== except) setExpanded(button, false);
    }
    if (!except || except !== hoverOpened) hoverOpened = null;
  }
  const desktop = matchMedia('(min-width:1151px)');
  desktop.addEventListener('change', () => close());
  for (const item of header.querySelectorAll<HTMLElement>('.tgitem')) {
    const trigger = item.querySelector<HTMLButtonElement>(':scope > button');
    item.addEventListener('pointerenter', event => {
      if (!desktop.matches || event.pointerType !== 'mouse' || !trigger) return;
      clearCloseTimer();
      close(trigger);
      setExpanded(trigger, true);
      hoverOpened = trigger;
    });
    item.addEventListener('pointerleave', event => {
      if (!desktop.matches || event.pointerType !== 'mouse' || !trigger) return;
      clearCloseTimer();
      closeTimer = window.setTimeout(() => {
        closeTimer = null;
        if (!item.matches(':hover') && !item.querySelector('.tgsub :focus')) {
          setExpanded(trigger, false);
          if (hoverOpened === trigger) hoverOpened = null;
        }
      }, 160);
    });
    item.addEventListener('focusout', event => {
      if (event.relatedTarget instanceof Node && !item.contains(event.relatedTarget) && trigger) {
        setExpanded(trigger, false);
        if (hoverOpened === trigger) hoverOpened = null;
      }
    });
  }
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('#theme-toggle')) return;
    const button = event.target.closest<HTMLButtonElement>('.tg .tgl, .tg .tgitem > button');
    if (!button) {
      if (event.target.closest('.tgsub')) return;
      return close();
    }
    if (desktop.matches && hoverOpened === button) {
      hoverOpened = null;
      return;
    }
    const opening = button.getAttribute('aria-expanded') !== 'true';
    close(toggle);
    setExpanded(button, opening);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = header.querySelector<HTMLButtonElement>('.tgitem > button[aria-expanded=true]');
    const focusInHeader = header.contains(document.activeElement);
    if (open) {
      close(toggle);
      if (focusInHeader) open.focus();
    } else if (toggle.getAttribute('aria-expanded') === 'true') {
      close();
      if (focusInHeader) toggle.focus();
    }
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget instanceof Node && !header.contains(event.relatedTarget)) close();
  });
  // Preserve bookmarks from the former hash-based router.
  const bookmarks: Record<string, string> = {
    "home": "/",
    "industries": "/#industries",
    "industry-heading": "/#industry-heading",
    "healthcare-heading": "/#healthcare-heading",
    "retail-heading": "/#retail-heading",
    "supply-chain-heading": "/#supply-chain-heading",
    "healthcare": "/healthcare",
    "retail": "/retail",
    "supply-chain": "/supply-chain",
    "about-us": "/about",
    "software": "/about#software",
    "implementation": "/about#implementation",
    "leadership": "/about#leadership",
    "solutions": "/solutions",
    "health-data": "/solutions#health-data",
    "claims": "/solutions#claims",
    "commerce": "/solutions#commerce",
    "logistics": "/solutions#logistics",
    "planning": "/solutions#planning",
    "our-services": "/services",
    "interfaces": "/services#interfaces",
    "azure": "/services#azure",
    "manhattan": "/services#manhattan",
    "blue-yonder": "/services#blue-yonder",
    "our-products": "/products",
    "gateway": "/products#gateway",
    "exchange": "/products#exchange",
    "monitor": "/products#monitor",
    "revenue": "/products#revenue",
    "ai": "/products#ai",
    "our-platform": "/platform",
    "intake": "/platform#intake",
    "routing": "/platform#routing",
    "review": "/platform#review",
    "who-we-serve": "/who-we-serve",
    "hospitals": "/who-we-serve#hospitals",
    "labs": "/who-we-serve#labs",
    "billing": "/who-we-serve#billing",
    "retailers": "/who-we-serve#retailers",
    "distribution": "/who-we-serve#distribution",
    "top": "/",
    "platform": "/auralane#platform",
    "products": "/auralane#products",
    "operations": "/auralane#operations",
    "flow": "/auralane#flow",
    "services": "/auralane#services",
    "faq": "/auralane#faq",
    "demo": "/contact",
    "contact": "/contact"
  };
  function migrateBookmark() {
    const hash = location.hash.slice(1);
    const destination = location.pathname === '/' && Object.prototype.hasOwnProperty.call(bookmarks, hash)
      ? bookmarks[hash]
      : location.pathname === '/auralane' && hash === 'demo' ? '/contact' : null;
    if (!destination) return;
    const url = new URL(destination, location.origin);
    url.search = location.search;
    if (url.href === location.href) return;
    if (url.pathname === location.pathname && !url.hash) {
      history.replaceState(null, '', url.href);
    } else {
      location.replace(url.href);
    }
  }
  migrateBookmark();
  window.addEventListener('hashchange', migrateBookmark);

  // Interactive 6-node architecture diagrams (.home-ai-canvas) across /, /retail, and /supply-chain
  const diagramTelemetry: Record<string, Array<{ paths: number[]; text: string }>> = {
    home: [
      { paths: [0, 4, 5], text: 'Clinical Systems · HL7, FHIR R4 & X12 feeds unified under governed MDM' },
      { paths: [1, 4, 5], text: 'Store & Orders · modernized retail platforms, checkout & order orchestration' },
      { paths: [2, 4, 5], text: 'Warehouse & TMS · connected warehouse, transportation & fulfillment networks' },
      { paths: [0, 1, 2, 4, 5], text: 'Data & AI Core · master data management & data governance keeping data trusted' },
      { paths: [2, 4], text: 'Cloud & Apps · modern digital platforms replacing legacy enterprise workflows' },
      { paths: [2, 5], text: 'AI & Analytics · governed, AI-driven analytics built for measurable impact' },
    ],
    retail: [
      { paths: [0, 4, 5], text: 'Digital Commerce · real-time ATP inventory & omnichannel promise dates active' },
      { paths: [1, 4, 5], text: 'Store POS · Manhattan ActiveStore checkout, returns & mobile associate workflows' },
      { paths: [2, 4, 5], text: 'Catalog & MDM · governed SKU, store & pricing golden records synchronized' },
      { paths: [0, 1, 2, 4, 5], text: 'OMS Core · ActiveOrder & Blue Yonder routing every online and store order' },
      { paths: [2, 4], text: 'Store Fulfill · BOPIS, curbside pickup & ship-from-store execution active' },
      { paths: [2, 5], text: 'Demand AI · forecasting, allocation & automated store replenishment streaming' },
    ],
    'supply-chain': [
      { paths: [0, 4, 5], text: 'Inbound & ASN · dock scheduling, receiving & slotting verified in real time' },
      { paths: [1, 4, 5], text: 'Warehouse Ops · Manhattan ActiveWarehouse & Blue Yonder wave picking active' },
      { paths: [2, 4, 5], text: 'Order Allocation · facility, SKU & inventory master data synchronized cleanly' },
      { paths: [0, 1, 2, 4, 5], text: 'WMS / TMS Core · unified warehouse execution & transportation optimization' },
      { paths: [2, 4], text: 'Carrier & Fleet · load consolidation, tendering & EDI 204/214 status active' },
      { paths: [2, 5], text: 'Live Dispatch · yard tracking, dock-to-delivery telemetry & AI exception alerts' },
    ],
  };

  for (const aiCanvas of document.querySelectorAll<HTMLElement>('[data-ai-diagram]')) {
    const key = aiCanvas.getAttribute('data-ai-diagram') || 'home';
    const telemetry = diagramTelemetry[key] || diagramTelemetry.home;
    const nodes = [...aiCanvas.querySelectorAll<HTMLButtonElement>('[data-ai-node]')];
    const mobileNodes = [...aiCanvas.querySelectorAll<HTMLButtonElement>('[data-ai-node-mobile]')];
    const pathEls = [...aiCanvas.querySelectorAll<SVGPathElement>('[data-ai-path]')];
    const pulseEls = [...aiCanvas.querySelectorAll<SVGPathElement>('[data-ai-pulse]')];
    const portEls = [...aiCanvas.querySelectorAll<HTMLElement>('[data-ai-port]')];
    const captionEl = aiCanvas.querySelector<HTMLElement>('[data-ai-caption]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let active = 2;
    let paused = false;
    let locked = false;

    const selectNode = (idx: number) => {
      active = idx % telemetry.length;
      const spec = telemetry[active];
      const onSet = new Set(spec.paths);
      nodes.forEach((n, i) => {
        const on = i === active;
        n.classList.toggle('is-active', on);
        n.setAttribute('aria-pressed', String(on));
      });
      mobileNodes.forEach((n, i) => n.classList.toggle('is-active', i === active));
      for (const p of pathEls) {
        p.style.opacity = onSet.has(Number(p.dataset.aiPath)) ? '1' : '0';
      }
      for (const p of pulseEls) {
        p.style.opacity = onSet.has(Number(p.dataset.aiPulse)) ? '1' : '0';
      }
      for (const pt of portEls) {
        pt.classList.toggle('is-active', onSet.has(Number(pt.dataset.aiPort)));
      }
      if (captionEl) captionEl.textContent = spec.text;
    };

    nodes.forEach((btn, i) => {
      btn.addEventListener('click', () => { locked = true; selectNode(i); });
      btn.addEventListener('mouseenter', () => { if (!locked) selectNode(i); });
    });
    mobileNodes.forEach((btn, i) => btn.addEventListener('click', () => { locked = true; selectNode(i); }));
    aiCanvas.addEventListener('mouseenter', () => { paused = true; });
    aiCanvas.addEventListener('mouseleave', () => { paused = false; });
    if (!reduced) {
      setInterval(() => { if (!paused && !locked) selectNode((active + 1) % 3); }, 3200);
    }
  }

  // Accessible client-side validation for /contact demo form
  const contactForm = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (contactForm) {
    const statusEl = contactForm.querySelector<HTMLElement>('[data-form-status]');
    contactForm.addEventListener('submit', event => {
      let firstInvalid: HTMLElement | null = null;
      for (const field of contactForm.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')) {
        const val = field.value.trim();
        const ok = field.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) : val.length > 0;
        field.setAttribute('aria-invalid', String(!ok));
        const errId = field.getAttribute('aria-describedby');
        const errEl = errId ? document.getElementById(errId) : null;
        if (errEl) errEl.hidden = ok;
        if (!ok && !firstInvalid) firstInvalid = field;
      }
      if (firstInvalid) {
        event.preventDefault();
        if (statusEl) statusEl.textContent = '';
        firstInvalid.focus();
      } else if (statusEl) {
        statusEl.textContent = 'Opening your email client to send your demo request to info@auralanesolutions.com…';
      }
    });
  }
})();
