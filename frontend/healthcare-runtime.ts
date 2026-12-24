(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Single sticky Healthcare header (desktop hover/click + mobile drawer + Escape)
  const subnav = document.querySelector<HTMLElement>('.hc-subnav');
  if (subnav) {
    const mobileToggle = subnav.querySelector<HTMLButtonElement>('.hc-sub-tgl');
    const triggers = [...subnav.querySelectorAll<HTMLButtonElement>('.hc-sub-item > button')];
    const allBtns = mobileToggle ? [mobileToggle, ...triggers] : triggers;
    const desktop = matchMedia('(min-width: 1181px)');
    let hoverBtn: HTMLButtonElement | null = null;
    let closeTimer: number | null = null;

    const clearCloseTimer = () => {
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    };

    const setExpanded = (b: HTMLButtonElement, open: boolean) => {
      b.setAttribute('aria-expanded', String(open));
      if (b === mobileToggle) {
        subnav.classList.toggle('is-menu-open', open);
      } else {
        b.closest('.hc-sub-item')?.classList.toggle('is-open', open);
      }
    };

    const closeAll = (except?: Element) => {
      clearCloseTimer();
      for (const b of allBtns) {
        if (b !== except) setExpanded(b, false);
      }
      if (!except || except !== hoverBtn) hoverBtn = null;
    };

    desktop.addEventListener('change', () => closeAll());
    for (const item of subnav.querySelectorAll<HTMLElement>('.hc-sub-item')) {
      const btn = item.querySelector<HTMLButtonElement>('button');
      if (!btn) continue;
      item.addEventListener('pointerenter', e => {
        if (!desktop.matches || e.pointerType !== 'mouse') return;
        clearCloseTimer();
        closeAll(btn);
        setExpanded(btn, true);
        hoverBtn = btn;
      });
      item.addEventListener('pointerleave', e => {
        if (!desktop.matches || e.pointerType !== 'mouse') return;
        clearCloseTimer();
        closeTimer = window.setTimeout(() => {
          closeTimer = null;
          if (!item.matches(':hover') && !item.querySelector('.hc-sub-menu :focus')) {
            setExpanded(btn, false);
            if (hoverBtn === btn) hoverBtn = null;
          }
        }, 160);
      });
      item.addEventListener('focusout', e => {
        if (e.relatedTarget instanceof Node && !item.contains(e.relatedTarget)) {
          setExpanded(btn, false);
          if (hoverBtn === btn) hoverBtn = null;
        }
      });
    }

    document.addEventListener('click', e => {
      if (!(e.target instanceof Element)) return;
      if (e.target.closest('#theme-toggle')) return;
      const btn = e.target.closest<HTMLButtonElement>('.hc-subnav .hc-sub-tgl, .hc-subnav .hc-sub-item > button');
      if (!btn) {
        if (e.target.closest('.hc-sub-menu')) return;
        return closeAll();
      }
      if (desktop.matches && hoverBtn === btn) {
        hoverBtn = null;
        return;
      }
      const opening = btn.getAttribute('aria-expanded') !== 'true';
      if (btn === mobileToggle) {
        closeAll();
        setExpanded(btn, opening);
      } else {
        closeAll(mobileToggle || undefined);
        setExpanded(btn, opening);
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const open = subnav.querySelector<HTMLButtonElement>('.hc-sub-item button[aria-expanded="true"]');
      const focusInside = subnav.contains(document.activeElement);
      if (open) {
        closeAll(mobileToggle || undefined);
        if (focusInside) open.focus();
      } else if (mobileToggle?.getAttribute('aria-expanded') === 'true') {
        closeAll();
        if (focusInside) mobileToggle.focus();
      }
    });
  }

  // 2. Scroll reveal (.rv) & word highlight (.kv-statement span)
  const reveals = [...document.querySelectorAll<HTMLElement>('.rv')];
  if (reveals.length && !reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('rv-enabled');
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    for (const el of reveals) io.observe(el);
    setTimeout(() => { for (const el of reveals) el.classList.add('in'); }, 1800);
  }
  const stmtSpans = [...document.querySelectorAll<HTMLElement>('.kv-statement span')];
  if (stmtSpans.length) {
    const light = () => {
      const vh = window.innerHeight || 800;
      for (const sp of stmtSpans) {
        const r = sp.getBoundingClientRect();
        sp.classList.toggle('lit', r.top < vh * 0.82);
      }
    };
    light();
    window.addEventListener('scroll', light, { passive: true });
  }

  // 3. Gateway interactive diagram (.gw-canvas)
  const GW_SOURCES = [
    { path: 'M 190 62 C 240 62, 244 186, 286 186', packet: 'ADT^A01 · mTLS verified · AA sent → Service Bus & Blob Storage' },
    { path: 'M 190 144 C 240 144, 244 186, 286 186', packet: 'X12 837P · facility-scoped rules → Service Bus & Blob Storage' },
    { path: 'M 190 228 C 240 228, 244 186, 286 186', packet: 'Bulk HL7 / PDF batch · validated → Service Bus & Blob Storage' },
    { path: 'M 190 310 C 240 310, 244 186, 286 186', packet: 'FHIR JSON payload · authenticated → Service Bus & Blob Storage' },
  ];
  for (const canvas of document.querySelectorAll<HTMLElement>('.gw-canvas')) {
    const desktopStage = canvas.querySelector<HTMLElement>('.gw-stage');
    const desktopNodes = desktopStage ? [...desktopStage.querySelectorAll<HTMLButtonElement>(':scope > button.gw-node')] : [];
    const mobileWrap = canvas.querySelector<HTMLElement>('.sm\\:hidden');
    const mobileNodes = mobileWrap ? [...mobileWrap.querySelectorAll<HTMLButtonElement>('button.gw-node')] : [];
    const svg = desktopStage?.querySelector<SVGSVGElement>('svg.gw-svg');
    const caption = canvas.querySelector<HTMLElement>('.gw-caption');
    const captionStatus = caption?.querySelector<HTMLElement>(':scope > span:first-child');
    if (desktopNodes.length < 4) continue;

    let active = 2;
    let paused = false;
    const render = (idx: number) => {
      active = idx % 4;
      desktopNodes.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === active);
        const port = btn.querySelector('.gw-port');
        if (port) port.classList.toggle('is-active', i === active);
      });
      mobileNodes.forEach((btn, i) => btn.classList.toggle('is-active', i === active));
      if (svg) {
        const activePaths = [...svg.querySelectorAll('path.gw-path-active')];
        const pulsePaths = [...svg.querySelectorAll('path.gw-beam-pulse')];
        if (activePaths[0]) activePaths[0].setAttribute('d', GW_SOURCES[active].path);
        if (pulsePaths[0]) pulsePaths[0].setAttribute('d', GW_SOURCES[active].path);
      }
      if (captionStatus) {
        const dot = captionStatus.querySelector('span');
        captionStatus.textContent = '';
        if (dot) captionStatus.appendChild(dot);
        captionStatus.appendChild(document.createTextNode(GW_SOURCES[active].packet));
      }
    };
    desktopNodes.forEach((btn, i) => {
      btn.addEventListener('click', () => render(i));
      btn.addEventListener('mouseenter', () => render(i));
    });
    mobileNodes.forEach((btn, i) => btn.addEventListener('click', () => render(i)));
    canvas.addEventListener('mouseenter', () => { paused = true; });
    canvas.addEventListener('mouseleave', () => { paused = false; });
    if (!reduced) {
      setInterval(() => { if (!paused) render((active + 1) % 4); }, 2800);
    }
  }

  // 4. 3-Step Platform Lifecycle Tabs (.ksteps)
  const KSTEP_DATA = [
    {
      kind: 'grid',
      items: [
        { label: 'Healthcare Gateway', href: '/healthcare/products/gateway-agent' },
        { label: 'Integration & Exchange', href: '/healthcare/products/integration-engine' },
        { label: 'FHIR Services', href: '/healthcare/products/fhir-server' },
        { label: 'Operations & Monitoring', href: '/healthcare/products/monitoring' },
        { label: 'Revenue Intelligence', href: '/healthcare/products/revenue-intelligence' },
        { label: 'Auralane AI', href: '/healthcare/products/auralane-ai' },
      ],
    },
    {
      kind: 'log',
      lines: [
        { ts: '01', text: 'HL7 v2 ADT^A01 received over mTLS MLLP via Auralane Healthcare Gateway' },
        { ts: '02', text: 'Source IP allowlist, sending facility crosswalk, and tenant boundary verified' },
        { ts: '03', text: 'Raw payload archived to tenant-scoped Blob Storage; AA acknowledgement returned' },
        { ts: '04', text: 'Parser and canonical mapper transform message to validated FHIR R4 Patient & Encounter' },
        { ts: '05', text: 'Event published to Azure Service Bus for approved downstream destinations' },
        { ts: '06', text: 'End-to-end message trace, timing, and audit receipt visible in Operations Console', ok: true },
      ],
    },
    {
      kind: 'checks',
      items: [
        { label: 'Healthcare Information Exchange', href: '/healthcare/solutions/hl7-mllp-integration' },
        { label: 'Connected Care Information', href: '/healthcare/solutions/fhir-apis' },
        { label: 'Health System Coordination', href: '/healthcare/solutions/ehr-connectivity' },
        { label: 'Revenue Operations (X12 & RCM)', href: '/healthcare/solutions/rcm-connectivity' },
        { label: 'Virtual Care Coordination', href: '/healthcare/solutions/virtual-care' },
        { label: 'Governed Workflow Automation', href: '/healthcare/solutions/healthcare-automation' },
        { label: 'Partner & Facility Onboarding', href: '/healthcare/onboarding' },
        { label: 'Auralane AI Operations', href: '/healthcare/ai-analytics' },
      ],
    },
  ];
  const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const NODE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 10h10M7 14h6"/></svg>';

  for (const ksteps of document.querySelectorAll<HTMLElement>('.ksteps')) {
    const tabs = [...ksteps.querySelectorAll<HTMLButtonElement>('.ksteps-tab')];
    const panel = ksteps.querySelector<HTMLElement>('.ksteps-panel');
    if (tabs.length < 3 || !panel) continue;
    const initialHtml = panel.innerHTML;
    let cur = 0;
    let paused = false;

    const showStep = (idx: number) => {
      cur = idx % 3;
      tabs.forEach((tab, i) => {
        const on = i === cur;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
        const bar = tab.querySelector<HTMLElement>('.ksteps-bar');
        if (bar && on) {
          bar.style.animation = 'none';
          void bar.offsetWidth;
          bar.style.animation = '';
        }
      });
      panel.setAttribute('aria-labelledby', `kstep-tab-${cur}`);
      const d = KSTEP_DATA[cur];
      if (cur === 0) {
        panel.innerHTML = initialHtml;
      } else if (d.kind === 'log' && d.lines) {
        panel.innerHTML = `<ol class="ksteps-log">${d.lines.map((l, i) =>
          `<li style="--i:${i}" class="${l.ok ? 'ok' : ''}"><span>${l.ts}</span>${l.text}</li>`
        ).join('')}</ol>`;
      } else if (d.items) {
        panel.innerHTML = `<ul class="ksteps-grid ksteps-checks">${d.items.map((it, i) =>
          `<li style="--i:${i}"><a class="ksteps-item" href="${it.href}"><span class="ksteps-check">${CHECK_SVG}</span><span>${it.label}</span></a></li>`
        ).join('')}</ul>`;
      }
    };

    tabs.forEach((tab, i) => tab.addEventListener('click', () => showStep(i)));
    ksteps.addEventListener('mouseenter', () => { paused = true; ksteps.classList.remove('is-playing'); });
    ksteps.addEventListener('mouseleave', () => { paused = false; if (!reduced) ksteps.classList.add('is-playing'); });
    if (!reduced) {
      setInterval(() => { if (!paused) showStep((cur + 1) % 3); }, 6000);
    }
  }

  // 5. Auralane AI Scenario Switcher (.aix)
  const AIX_SCENARIOS = [
    {
      id: 'exceptions',
      outcomeTitle: 'Faster root-cause clarity without digging through raw logs',
      outcomeDesc: 'Correlates gateway receipts, facility crosswalks, validation errors, and retry state into an operator-ready explanation with reviewable next steps.',
      prompt: 'Why did ADT^A08 message CTRL-88412 fail routing for Regional Hospital East?',
      scope: 'tenant:regional-east · trace.read · route.inspect',
      note: 'Replay or route changes require explicit human approval.',
      steps: [
        'Matched Gateway receipt CTRL-88412 at 10:14:02 UTC (mTLS verified, AA sent).',
        'Identified missing facility crosswalk entry for sending application LAB_EXT_02.',
        'Confirmed raw payload is safely archived in tenant Blob Storage for deterministic replay.',
      ],
      sources: ['Gateway Receipt', 'Crosswalk Policy', 'Blob Archive Ref'],
      action: 'Draft Crosswalk Update & Queue Replay for Approval',
    },
    {
      id: 'revenue',
      outcomeTitle: 'Surface recoverable revenue and missing documentation earlier',
      outcomeDesc: 'Evaluates eligibility, prior authorization readiness, denial trends, and remittance mismatches against recorded workflow evidence.',
      prompt: 'Review prior authorization readiness and denial risk for outpatient MRI claim batch #409.',
      scope: 'rcm:claims.read · x12:278.read · policy.read',
      note: 'No claim or payer submission is sent without authorized approval.',
      steps: [
        'Checked X12 270/271 eligibility coverage active across 14 of 14 scheduled encounters.',
        'Flagged 2 cases missing clinical necessity documentation before X12 278 submission.',
        'Cited prior payer CARC-197 denial pattern to prevent avoidable rework.',
      ],
      sources: ['X12 271 Response', 'FHIR ServiceRequest', 'Denial History'],
      action: 'Route 2 Documentation Requests to Revenue Team',
    },
    {
      id: 'governance',
      outcomeTitle: 'Continuous visibility across connected hospitals and partners',
      outcomeDesc: 'Summarizes silent feeds, queue lag, certificate expirations, and exception trends across facilities while enforcing strict tenant boundaries.',
      prompt: 'Summarize interface health and upcoming certificate renewals across our pilot facilities.',
      scope: 'ops:health.read · cert.metadata.read',
      note: 'Credentials and private keys are never exposed to AI tools.',
      steps: [
        'All 4 Healthcare Gateway listeners healthy; zero unacknowledged MLLP frames in last 24h.',
        'Flagged 1 partner mTLS client certificate expiring in 18 days for Clinic North.',
        'Prepared renewal notification workflow for tenant administrator review.',
      ],
      sources: ['Gateway Telemetry', 'Cert Expiry Registry', 'Audit Log'],
      action: 'Generate Renewal Notice for Admin Sign-Off',
    },
    {
      id: 'connectors',
      outcomeTitle: 'Validate real healthcare workflows before production commitment',
      outcomeDesc: 'Pairs synthetic test payloads, bounded connectors, and explicit acceptance criteria so IT, security, and clinical leaders decide on evidence.',
      prompt: 'Prepare a bounded pilot verification checklist for our EHR-to-FHIR integration.',
      scope: 'pilot:blueprint.read · samples.read',
      note: 'Production activation remains gated behind explicit sign-off.',
      steps: [
        'Selected synthetic ADT, ORU, and X12 test suites covering success and negative cases.',
        'Mapped Azure Service Bus and Blob Storage delivery routes for Customer Cloud.',
        'Generated sign-off checklist covering mTLS, allowlists, retry recovery, and audit.',
      ],
      sources: ['Test Sample Suite', 'Deployment Blueprint', 'Security Checklist'],
      action: 'Export Pilot Acceptance Plan',
    },
  ];

  for (const aix of document.querySelectorAll<HTMLElement>('.aix')) {
    const tabs = [...aix.querySelectorAll<HTMLButtonElement>('.aix-tab')];
    const outcome = aix.querySelector<HTMLElement>('.aix-outcome');
    const chatBody = aix.querySelector<HTMLElement>('.chat-body');
    const chatFoot = aix.querySelector<HTMLElement>('.chat-foot');
    if (tabs.length < 4 || !outcome || !chatBody || !chatFoot) continue;
    let cur = 0;
    let paused = false;

    const renderAix = (idx: number) => {
      cur = idx % AIX_SCENARIOS.length;
      const s = AIX_SCENARIOS[cur];
      tabs.forEach((tab, i) => {
        const on = i === cur;
        tab.classList.toggle('on', on);
        tab.setAttribute('aria-selected', String(on));
        const existingBar = tab.querySelector('.aix-progress');
        if (existingBar) existingBar.remove();
        if (on) {
          const bar = document.createElement('span');
          bar.className = `aix-progress${paused ? ' paused' : ''}`;
          bar.style.setProperty('--dur', '8500ms');
          bar.setAttribute('aria-hidden', 'true');
          tab.appendChild(bar);
        }
      });
      outcome.innerHTML = `<span class="aix-outcome-k">Operational Outcome</span><strong class="text-[16px] font-semibold leading-snug text-[var(--text)]">${s.outcomeTitle}</strong><p class="text-[13.5px] leading-relaxed text-[var(--grey)]">${s.outcomeDesc}</p>`;
      chatBody.innerHTML = `<div class="msg-user">${s.prompt}</div><div class="msg-ai"><span class="msg-avatar" aria-hidden="true">${NODE_SVG}</span><div class="msg-card"><ol class="flex list-none flex-col gap-2">${s.steps.map(st => `<li class="flex items-start gap-2"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span><span>${st}</span></li>`).join('')}</ol><div class="flex flex-wrap gap-1.5 pt-1">${s.sources.map(src => `<span class="rounded-full border border-[var(--line)] bg-[var(--panel)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-2)]">${src}</span>`).join('')}</div><span class="inline-flex self-start items-center gap-1.5 rounded-full border border-[rgba(var(--accent-rgb),0.45)] bg-[rgba(var(--accent-rgb),0.08)] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--accent)]">${s.action}</span></div></div>`;
      const footSpans = chatFoot.querySelectorAll<HTMLElement>('span');
      if (footSpans[0]) {
        const icon = footSpans[0].querySelector('svg');
        footSpans[0].innerHTML = (icon ? icon.outerHTML : '') + s.scope;
      }
      if (footSpans[1]) footSpans[1].textContent = s.note;
    };

    tabs.forEach((tab, i) => tab.addEventListener('click', () => renderAix(i)));
    aix.addEventListener('mouseenter', () => {
      paused = true;
      aix.querySelector('.aix-progress')?.classList.add('paused');
    });
    aix.addEventListener('mouseleave', () => {
      paused = false;
      aix.querySelector('.aix-progress')?.classList.remove('paused');
    });
    if (!reduced) {
      setInterval(() => { if (!paused) renderAix((cur + 1) % AIX_SCENARIOS.length); }, 8500);
    }
  }

  // 6. Platform Architecture Layer Switcher (.pa-layers)
  const PA_LAYERS = [
    {
      num: '01',
      title: 'Ingress & Edge',
      summary: 'Receive clinical, financial, imaging, and partner traffic close to the source with durable local outbox recovery and strict identity validation.',
      anchorTitle: 'Auralane Healthcare Gateway',
      anchorBody: 'Managed Windows service supporting HL7 v2 over MLLP, bulk FHS/BHS files, X12 EDI, SFTP folders, and HTTPS APIs for Auralane Cloud or Customer Cloud.',
      anchorHref: '/healthcare/products/gateway-agent',
      modules: [
        { title: 'Source Trust Controls', desc: 'mTLS certificates, sender IP/CIDR allowlists, and facility ownership checks.', href: '/healthcare/platform/security-compliance' },
        { title: 'Raw Payload Archive', desc: 'Immutable tenant-scoped Blob archival with deterministic message acknowledgements.', href: '/healthcare/products/mllp-gateway' },
        { title: 'Durable Outbox', desc: 'Local persistence and restart-safe retry logic protect against transient cloud outages.', href: '/healthcare/products/gateway-agent' },
        { title: 'Multi-Format Intake', desc: 'HL7 v2, X12 EDI, DICOM, CDA documents, CSV batches, and partner JSON.', href: '/healthcare/products/clinical-data-exchange' },
      ],
    },
    {
      num: '02',
      title: 'Normalize & Validate',
      summary: 'Parse disparate source feeds into a consistent canonical model and validated FHIR R4 resources without losing source provenance.',
      anchorTitle: 'Integration Engine & FHIR Services',
      anchorBody: 'Separates dispatch, parsing, canonical transformation, FHIR profile validation, and terminology mapping so teams can scale safely.',
      anchorHref: '/healthcare/products/integration-engine',
      modules: [
        { title: 'Canonical Data Model', desc: 'Decouples upstream format quirks from downstream clinical and financial consumers.', href: '/healthcare/products/integration-engine' },
        { title: 'FHIR R4 Validation', desc: 'Validates bundles and resources against governed Auralane StructureDefinitions.', href: '/healthcare/products/fhir-server' },
        { title: 'Identity & Terminology', desc: 'LOINC, SNOMED CT, RxNorm, ICD/CPT mappings and patient identity reconciliation.', href: '/healthcare/products/identity-terminology' },
        { title: 'Event Routing', desc: 'Azure Service Bus topics fan out validated payloads to approved destinations.', href: '/healthcare/products/event-partner-delivery' },
      ],
    },
    {
      num: '03',
      title: 'Govern & Operate',
      summary: 'Preserve tenant and hospital isolation across every query, storage path, route approval, and operational trace.',
      anchorTitle: 'Operations & Governance Control Plane',
      anchorBody: 'Routes stay disabled until reviewed. Operators trace every control ID from receipt through validation, delivery, error context, and replay.',
      anchorHref: '/healthcare/products/monitoring',
      modules: [
        { title: 'Message-Level Tracing', desc: 'Search by facility, control ID, message type, trigger, stage, and status.', href: '/healthcare/products/monitoring' },
        { title: 'Tenant & Facility Isolation', desc: 'Strict boundaries enforced across APIs, queues, storage, and audit logs.', href: '/healthcare/platform/security-compliance' },
        { title: 'Controlled Onboarding', desc: 'Structured tenant registration, certificate workflows, and explicit route approvals.', href: '/healthcare/onboarding' },
        { title: 'Deployment Topology', desc: 'Supports Auralane-managed SaaS, Customer Cloud Azure, or hybrid private networks.', href: '/healthcare/deployment' },
      ],
    },
    {
      num: '04',
      title: 'Activate & Assist',
      summary: 'Turn validated healthcare exchange into revenue visibility, digital care experiences, developer APIs, and human-approved AI operations.',
      anchorTitle: 'Revenue, Portals & Auralane AI',
      anchorBody: 'Closed-loop operational intelligence grounded in verified traces, runbooks, and revenue events—always keeping human judgment in control.',
      anchorHref: '/healthcare/ai-analytics',
      modules: [
        { title: 'Revenue Connectivity', desc: 'Eligibility (270/271), prior auth (278), claims (837), status (276/277), and remittance (835).', href: '/healthcare/products/revenue-intelligence' },
        { title: 'Patient & Provider Access', desc: 'Role-scoped portals, care coordination, and virtual care workflows.', href: '/healthcare/products/patient-provider-experience' },
        { title: 'Auralane AI Operations', desc: 'Investigate exceptions, detect revenue leakage, and route actions for approval.', href: '/healthcare/products/auralane-ai' },
        { title: 'Healthcare Data Platform', desc: 'PostgreSQL analytics foundation over validated traces and clinical context.', href: '/healthcare/products/healthcare-data-platform' },
      ],
    },
  ];

  for (const layersList of document.querySelectorAll<HTMLElement>('.pa-layers')) {
    const container = layersList.closest('.flex.flex-col.gap-6');
    const btns = [...layersList.querySelectorAll<HTMLButtonElement>('button.pa-layer')];
    const detailPanel = container?.children[1] as HTMLElement | undefined;
    if (btns.length < 4 || !detailPanel) continue;

    const showLayer = (idx: number) => {
      const layer = PA_LAYERS[idx % PA_LAYERS.length];
      btns.forEach((b, i) => {
        const on = i === idx;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
      });
      detailPanel.innerHTML = `<div class="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]"><div class="flex flex-col justify-between gap-4 rounded-[16px] border border-[var(--line)] bg-[var(--bg-2)] p-6"><div class="flex flex-col gap-3"><span class="ax-label">Layer ${layer.num} · ${layer.title}</span><h3 class="text-[22px] font-semibold tracking-tight text-[var(--text)]">${layer.anchorTitle}</h3><p class="text-[14.5px] leading-relaxed text-[var(--grey)]">${layer.summary}</p><p class="text-[13.5px] leading-relaxed text-[var(--text-2)]">${layer.anchorBody}</p></div><a class="ax-arrow mt-2" href="${layer.anchorHref}">Explore ${layer.anchorTitle}</a></div><div class="grid gap-3.5 sm:grid-cols-2">${layer.modules.map(m => `<a class="ax-fcard !p-6 group" href="${m.href}"><h4 class="text-[15.5px] font-semibold text-[var(--text)]">${m.title}</h4><p class="text-[13.5px] leading-relaxed text-[var(--grey)]">${m.desc}</p><span class="ax-arrow mt-auto pt-2">View capability</span></a>`).join('')}</div></div>`;
    };
    btns.forEach((b, i) => b.addEventListener('click', () => showLayer(i)));
  }
})();
