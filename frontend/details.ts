// Unified dark-first detail pages (/contact, /auralane, /leadership, /credits)
// Consolidated onto the single Auralane / Axionethra design system (axionethra.css + home.css + navigation.css).
// Zero legacy system.css / ui/* / motion/* dependencies; all historical #fragment anchors preserved.

const platformHubDiagram = `<svg viewBox="0 0 420 260" class="sector-viz" aria-label="Platforms Srinivasan Cota has delivered: Manhattan WMOS, Active Omni, Blue Yonder, RedPrairie, Infor WMS, Korber, Blue Martini and SmartStream" role="img" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lead-hub" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="lead-line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="var(--accent)"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="url(#lead-line)" stroke-width="1.5" opacity="0.72">
    <path d="M 122 36 C 156 36, 158 130, 174 130"/>
    <path d="M 122 98 C 152 98, 156 130, 174 130"/>
    <path d="M 122 162 C 152 162, 156 130, 174 130"/>
    <path d="M 122 224 C 156 224, 158 130, 174 130"/>
    <path d="M 246 130 C 262 130, 264 36, 298 36"/>
    <path d="M 246 130 C 264 130, 268 98, 298 98"/>
    <path d="M 246 130 C 264 130, 268 162, 298 162"/>
    <path d="M 246 130 C 262 130, 264 224, 298 224"/>
  </g>
  <g transform="translate(8 16)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Manhattan WMOS</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">WMS Execution</text><circle cx="114" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(8 78)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.3"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Active Omni</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">OMS &amp; Store</text><circle cx="114" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(8 142)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Blue Yonder</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">WMS &amp; Commerce</text><circle cx="114" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(8 204)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">RedPrairie</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Distribution WMS</text><circle cx="114" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(174 92)">
    <rect x="-7" y="-7" width="86" height="90" rx="20" fill="none" stroke="rgba(var(--accent-rgb), 0.25)" stroke-width="1.2"/>
    <rect x="-3" y="-3" width="78" height="82" rx="17" fill="none" stroke="rgba(var(--accent-rgb), 0.45)" stroke-width="1.2"/>
    <rect width="72" height="76" rx="14" fill="url(#lead-hub)" stroke="rgba(255,255,255,0.14)"/>
    <g transform="translate(24 12)" fill="none" stroke="#38bdf8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7Z"/><path d="M3 7l9 5 9-5M12 12v10"/></g>
    <text x="36" y="52" text-anchor="middle" fill="#fff" font-family="var(--sans)" font-size="10.5" font-weight="600">Platforms</text>
    <text x="36" y="64" text-anchor="middle" fill="#94a3b8" font-family="var(--mono)" font-size="8">8 Delivered</text>
  </g>
  <g transform="translate(298 16)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Infor WMS</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Warehouse Ops</text><circle cx="0" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(298 78)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Körber</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Supply Chain</text><circle cx="0" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(298 142)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Blue Martini</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">E-commerce</text><circle cx="0" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(298 204)"><rect width="114" height="40" rx="10" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="18" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">SmartStream</text><text x="12" y="31" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Enterprise ERP</text><circle cx="0" cy="20" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
</svg>`;

const gatewayBowtieDiagram = `<svg viewBox="0 0 420 236" class="sector-viz" aria-label="HL7 v2 messages, X12 EDI files, SFTP drops and API calls enter the Auralane Gateway and leave for Azure Service Bus and Azure Blob Storage" role="img" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gw-mini-hub" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="gw-mini-line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="var(--accent)"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="var(--line-2)" stroke-width="1.5">
    <path d="M 122 34 C 154 34, 156 106, 174 106"/>
    <path d="M 122 84 C 150 84, 156 106, 174 106"/>
    <path d="M 122 184 C 154 184, 156 106, 174 106"/>
  </g>
  <g fill="none" stroke="url(#gw-mini-line)" stroke-width="2">
    <path d="M 122 134 C 150 134, 156 106, 174 106"/>
    <path d="M 246 106 C 266 106, 268 78, 298 78"/>
    <path d="M 246 106 C 266 106, 268 134, 298 134"/>
  </g>
  <g transform="translate(8 16)"><rect width="114" height="36" rx="9" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="16" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">HL7 v2</text><text x="12" y="28" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">MLLP Listener</text><circle cx="114" cy="18" r="2.8" fill="var(--panel)" stroke="var(--line-2)" stroke-width="1.4"/></g>
  <g transform="translate(8 66)"><rect width="114" height="36" rx="9" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="16" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">X12 EDI</text><text x="12" y="28" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">837, 835, 270</text><circle cx="114" cy="18" r="2.8" fill="var(--panel)" stroke="var(--line-2)" stroke-width="1.4"/></g>
  <g transform="translate(8 116)"><rect width="114" height="36" rx="9" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.4"/><text x="12" y="16" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">SFTP Batches</text><text x="12" y="28" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Files &amp; PDFs</text><circle cx="114" cy="18" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.6"/></g>
  <g transform="translate(8 166)"><rect width="114" height="36" rx="9" fill="var(--panel)" stroke="var(--line-2)"/><text x="12" y="16" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">REST API</text><text x="12" y="28" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Direct Intake</text><circle cx="114" cy="18" r="2.8" fill="var(--panel)" stroke="var(--line-2)" stroke-width="1.4"/></g>
  <g transform="translate(174 68)">
    <rect x="-6" y="-6" width="84" height="88" rx="20" fill="none" stroke="rgba(var(--accent-rgb), 0.25)" stroke-width="1.2"/>
    <rect x="-2" y="-2" width="76" height="80" rx="16" fill="none" stroke="rgba(var(--accent-rgb), 0.45)" stroke-width="1.2"/>
    <rect width="72" height="76" rx="14" fill="url(#gw-mini-hub)" stroke="rgba(255,255,255,0.14)"/>
    <g transform="translate(24 12)" fill="none" stroke="#38bdf8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1.8"/><rect x="3" y="14" width="18" height="6" rx="1.8"/><circle cx="7" cy="7" r="1" fill="#34d399" stroke="none"/><circle cx="7" cy="17" r="1" fill="#38bdf8" stroke="none"/></g>
    <text x="36" y="52" text-anchor="middle" fill="#fff" font-family="var(--sans)" font-size="10.5" font-weight="600">Gateway</text>
    <text x="36" y="64" text-anchor="middle" fill="#94a3b8" font-family="var(--mono)" font-size="8">Windows Edge</text>
  </g>
  <g transform="translate(298 56)"><rect width="114" height="44" rx="10" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.3"/><text x="12" y="19" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Service Bus</text><text x="12" y="33" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Azure Messages</text><circle cx="0" cy="22" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(298 112)"><rect width="114" height="44" rx="10" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.3"/><text x="12" y="19" fill="var(--text)" font-family="var(--sans)" font-size="10.5" font-weight="600">Blob Storage</text><text x="12" y="33" fill="var(--grey)" font-family="var(--mono)" font-size="8.5">Azure Evidence</text><circle cx="0" cy="22" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"/></g>
  <g transform="translate(36 208)"><rect width="348" height="22" rx="11" fill="var(--panel)" stroke="var(--line)"/><circle cx="14" cy="11" r="3.5" fill="var(--green)"/><text x="25" y="14" fill="var(--text-2)" font-family="var(--mono)" font-size="8.5">mTLS verified · durable local outbox → Azure delivery</text></g>
</svg>`;

export const details = [
  {
    path: "/contact",
    title: "Book a demo | AURALANE",
    description: "Request an Auralane architecture briefing across Healthcare, Retail, Supply Chain, MDM & Governance, or AI-driven analytics.",
    content: `<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">Architecture Briefing &amp; Demo</span>
    <h1 class="ax-h1 mt-4 max-w-[26ch]" id="demo-h">Book an Auralane demo<span class="mt-1.5 block text-[var(--accent)]">with the engineers who build and run it.</span></h1>
    <p class="ax-lede mt-5">Tell us which healthcare, retail, or supply chain systems you need to connect. We will walk through real integration patterns, master data governance, and sample payloads matched to your environment.</p>
  </div>
</section>
<section class="ax-section" id="demo" aria-labelledby="demo-h">
  <div class="ax-wrap v-split-form">
    <div class="v-stack">
      <span class="ax-label">What We Cover</span>
      <h2 class="ax-h2">A focused engineering walkthrough.<span class="g">Zero generic slide decks.</span></h2>
      <ul class="v-rows">
        <li><b>Bring a feed</b><p>Synthetic HL7 v2, FHIR R4, or X12 EDI files are enough for a first technical review.</p></li>
        <li><b>Ask about your network</b><p>We cover Auralane Healthcare Gateway deployment, mTLS sender allowlists, and Azure Service Bus / Blob delivery.</p></li>
        <li><b>Retail and supply chain</b><p>Use the same form for Manhattan Active, Blue Yonder, store modernization, WMS/TMS, or MDM &amp; Governance programs.</p></li>
        <li><b>Direct email</b><p>Prefer email? Write directly to <a class="v-inline-link" href="mailto:info@auralanesolutions.com">info@auralanesolutions.com</a>.</p></li>
      </ul>
      <div class="v-mini-note">
        <span class="ax-label">Engagement Path</span>
        <p>Discovery &amp; Architecture Review → Synthetic / Pilot Validation → Governed Production Rollout</p>
      </div>
    </div>
    <div class="v-form-card">
      <h3>Request an Auralane demo</h3>
      <p class="v-form-sub">Share your organization, focus area, and the systems you want to modernize or connect.</p>
      <form class="v-form" id="contact-form" data-contact-form action="mailto:info@auralanesolutions.com" method="post" enctype="text/plain" novalidate>
        <div class="v-field">
          <label for="f-name">Name *</label>
          <input id="f-name" name="name" type="text" autocomplete="name" placeholder="Full name" required aria-describedby="f-name-err">
          <p class="v-field-err" id="f-name-err" hidden>Please enter your name.</p>
        </div>
        <div class="v-field">
          <label for="f-email">Work email *</label>
          <input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="name@company.com" required aria-describedby="f-email-err">
          <p class="v-field-err" id="f-email-err" hidden>Please enter a valid work email address.</p>
        </div>
        <div class="v-field v-field--full">
          <label for="f-org">Organization *</label>
          <input id="f-org" name="organization" type="text" autocomplete="organization" placeholder="Hospital, health tech vendor, retailer, or logistics team" required aria-describedby="f-org-err">
          <p class="v-field-err" id="f-org-err" hidden>Please enter your organization name.</p>
        </div>
        <div class="v-field v-field--full">
          <label for="f-topic">Primary focus</label>
          <select id="f-topic" name="topic">
            <option>Auralane for Healthcare (HL7, FHIR R4, X12, AI)</option>
            <option>Retail Modernization (Manhattan ActiveOrder / ActiveStore / Blue Yonder)</option>
            <option>Supply Chain Execution (WMS / TMS / Logistics)</option>
            <option>Master Data Management, Cloud &amp; AI Analytics</option>
          </select>
        </div>
        <div class="v-field v-field--full">
          <label for="f-need">Systems to connect *</label>
          <textarea id="f-need" name="systems" rows="6" placeholder="Describe your source systems, data formats, cloud targets, or operational goals" required aria-describedby="f-need-err"></textarea>
          <p class="v-field-err" id="f-need-err" hidden>Please describe the systems you want to connect.</p>
        </div>
        <div class="v-field--full v-form-actions">
          <button class="ax-btn ax-btn-primary" type="submit">Book a demo <span aria-hidden="true">→</span></button>
          <p class="v-form-status" role="status" aria-live="polite" data-form-status></p>
        </div>
      </form>
    </div>
  </div>
</section>`,
  },
  {
    path: "/auralane",
    title: "AURALANE | Healthcare Data Exchange & Supply Chain",
    description: "Auralane connects healthcare systems using HL7 v2, X12 EDI and FHIR R4, and implements Manhattan Active and Blue Yonder for retail and supply chain teams.",
    content: `<section class="ax-hero-split" id="top">
  <div class="ax-wrap v-split-even">
    <div class="flex flex-col items-start gap-6">
      <a class="ax-hero-pill" href="#products"><span class="h-2 w-2 rounded-full bg-[var(--green)]"></span>Auralane Platform · Healthcare, Retail &amp; Supply Chain</a>
      <h1 class="ax-h1" id="hero-h">Healthcare data exchange software<span class="mt-1.5 block text-[var(--accent)]">and enterprise platform engineering.</span></h1>
      <p class="ax-lede">Auralane moves HL7 v2, X12 EDI, and FHIR R4 data between hospitals, labs, and health tech vendors with every message tracked—and implements Manhattan Active and Blue Yonder across retail and supply chain networks.</p>
      <div class="ax-btn-row pt-1">
        <a class="ax-btn ax-btn-primary" href="/contact">Book a demo <span aria-hidden="true">→</span></a>
        <a class="ax-btn ax-btn-ghost" href="/healthcare">Explore Healthcare Suite</a>
      </div>
    </div>
    <div class="v-console" role="region" aria-label="Auralane AI investigating 14 held lab results with human approval gate">
      <div class="v-console-head">
        <span class="v-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span><b>Auralane AI</b> · Exception Triage</span>
        <span class="v-console-badge">Gateway · Northside Lab</span>
      </div>
      <div class="v-console-body">
        <div class="v-console-msg v-console-msg--user">Why were 14 lab results held overnight?</div>
        <div class="v-console-step">Inspecting 14 ORU^R01 payloads &amp; validation evidence…</div>
        <div class="v-console-msg">All 14 messages came from <code>LAB-02</code> with an empty <code>MSH-9</code> segment, so validation held them safely in the durable local outbox. Zero messages were lost. Approve replay once the sender rule is updated.</div>
        <div class="v-console-foot">
          <span class="v-pill-ok">Evidence locked · 14 records</span>
          <span class="v-pill-act">Human approval required for retry</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="ax-section" id="platform" aria-labelledby="platform-h">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Message Lifecycle</span>
      <h2 class="ax-h2" id="platform-h">A platform that tracks every message<span class="g">from edge intake to audited delivery.</span></h2>
      <p class="ax-lede">Auralane receives a message, validates it, maps it to canonical JSON and FHIR R4, and delivers it. Every step records inspectable evidence you can trace, replay, or hand to an operator. <a class="v-inline-link" href="#products">See the five products</a>.</p>
    </div>
    <div class="v-grid-4">
      <article class="ax-fcard"><span class="v-step-num">01</span><h3>Intake</h3><p>MLLP over mTLS, X12 EDI, SFTP batches, and REST APIs checked against sender allowlists and persisted to a durable outbox.</p><code class="v-code-tag">MLLP · mTLS · Outbox</code></article>
      <article class="ax-fcard"><span class="v-step-num">02</span><h3>Validate</h3><p>Structural checks on <code>MSH-3</code>, <code>MSH-4</code>, <code>MSH-9</code>, and X12 ISA/GS envelopes catch broken feeds before downstream impact.</p><code class="v-code-tag">Zero silent drops</code></article>
      <article class="ax-fcard"><span class="v-step-num">03</span><h3>Transform</h3><p>Normalize HL7 v2.5.1 and EDI payloads into governed canonical JSON and validated FHIR R4 Patient &amp; Observation profiles.</p><code class="v-code-tag">Canonical JSON · FHIR R4</code></article>
      <article class="ax-fcard"><span class="v-step-num">04</span><h3>Deliver &amp; Trace</h3><p>Publish to Azure Service Bus, Blob Storage, or partner APIs with complete correlation IDs and one-click approved replay.</p><code class="v-code-tag">Azure Service Bus · Blob</code></article>
    </div>
  </div>
</section>

<section class="ax-section kv-tint" id="products" aria-labelledby="products-h">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Healthcare Product Suite</span>
      <h2 class="ax-h2" id="products-h">Five Auralane products,<span class="g">starting at the Gateway.</span></h2>
    </div>
    <div class="v-grid-2">
      <article class="ax-fcard">
        <span class="ax-label">01 · Edge Ingestion</span>
        <h3>Gateway receives data at the source</h3>
        <p>A Windows service inside the hospital or vendor network accepts HL7 v2, X12 EDI, SFTP files, and API calls while queuing locally through outages.</p>
        <pre class="v-pre"><code>MSH|^~\\&amp;|LAB-01|NORTHSIDE|AXG|TGX||ORU^R01|88213|P|2.5.1
PID|1||48213^^^MRN||TEST^PATIENT
OBR|1||L-7741|CBC^Complete blood count
OBX|1|NM|WBC||6.1|10*3/uL|4.0-11.0|N</code></pre>
        <a class="ax-arrow mt-auto" href="/healthcare/products/gateway-agent">Explore Healthcare Gateway</a>
      </article>
      <article class="ax-fcard">
        <span class="ax-label">02 · Normalization &amp; Routing</span>
        <h3>Integration &amp; Exchange maps it</h3>
        <p>Parses incoming formats, enforces master data governance rules, maps cleanly to canonical JSON and FHIR R4, and routes to each target application.</p>
        <ul class="v-checklist">
          <li>Parsed HL7 v2.5.1 &amp; verified sender identity</li>
          <li>Normalized into governed canonical JSON</li>
          <li>Mapped to FHIR R4 Patient &amp; Observation</li>
          <li>Validated against profile constraints</li>
          <li>Routed to downstream EHR &amp; partner APIs</li>
        </ul>
        <a class="ax-arrow mt-auto" href="/healthcare/products/integration-engine">Explore Integration &amp; Exchange</a>
      </article>
    </div>
  </div>
</section>

<section class="ax-section" id="operations" aria-labelledby="operations-h">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Operations, Revenue &amp; AI</span>
      <h2 class="ax-h2" id="operations-h">Operations, revenue, and AI products<span class="g">running on the same trusted messages.</span></h2>
    </div>
    <div class="v-grid-3">
      <article class="ax-fcard">
        <span class="ax-label">03 · Operations &amp; Monitoring</span>
        <h3>Message tracking and retries in one queue</h3>
        <p>Inspect held payloads, view exact segment errors, and execute audited retries without writing custom scripts or digging through log files.</p>
        <div class="v-metric-chip"><b>1,204</b><span>Delivered today with full evidence</span></div>
        <a class="ax-arrow mt-auto" href="/healthcare/products/monitoring">Operations &amp; Monitoring</a>
      </article>
      <article class="ax-fcard">
        <span class="ax-label">04 · Revenue Intelligence</span>
        <h3>Eligibility, claim quality, and denial insights</h3>
        <p>Analyze X12 270/271, 837, and 835 remittance flows by payer to prevent avoidable denials and surface underpayments early.</p>
        <div class="v-metric-chip"><b>94%</b><span>First-pass 837 acceptance target</span></div>
        <a class="ax-arrow mt-auto" href="/healthcare/products/revenue-intelligence">Auralane Revenue Intelligence</a>
      </article>
      <article class="ax-fcard">
        <span class="ax-label">05 · Auralane AI</span>
        <h3>Asks before it acts, grounded in evidence</h3>
        <p>Investigates exceptions and flags revenue leakage automatically while keeping every write action or routing change gated by human approval.</p>
        <div class="v-metric-chip"><b>100%</b><span>Approval-gated write actions</span></div>
        <a class="ax-arrow mt-auto" href="/healthcare/products/auralane-ai">Explore Auralane AI</a>
      </article>
    </div>
  </div>
</section>

<section class="ax-section kv-tint" id="statement" aria-label="Engineering tests">
  <div class="ax-wrap">
    <div class="v-callout">
      <span class="ax-label">Engineering Validation</span>
      <p class="v-callout-text">In controlled engineering tests, Auralane processed more than <strong>10,000</strong> synthetic healthcare messages through intake, delivery, transformation, FHIR validation, routing, and recovery. Production readiness is confirmed in each customer deployment.</p>
    </div>
  </div>
</section>

<section class="ax-section" id="flow" aria-labelledby="flow-h">
  <div class="ax-wrap v-split-wide">
    <div class="v-stack">
      <span class="ax-label">Edge-to-Cloud Architecture</span>
      <h2 class="ax-h2" id="flow-h">Gateway runs inside your network.</h2>
      <ul class="v-rows">
        <li><b>Known senders only</b><p>mTLS source identity and IP allowlists decide who may transmit.</p></li>
        <li><b>Checked on arrival</b><p>MSH-3, MSH-4, and MSH-9 are validated before any payload moves on.</p></li>
        <li><b>Held through outages</b><p>A durable local outbox retries cleanly until Azure accepts the message.</p></li>
        <li><b>Your cloud or ours</b><p>Deliver to Azure Service Bus, Azure Blob Storage, or both.</p></li>
      </ul>
    </div>
    <div class="ax-canvas-surface p-5">${gatewayBowtieDiagram}</div>
  </div>
</section>

<section class="ax-section kv-tint" id="faq" aria-labelledby="faq-h">
  <div class="ax-wrap v-split-wide v-split-wide--top">
    <div class="v-stack">
      <span class="ax-label">Common Questions</span>
      <h2 class="ax-h2" id="faq-h">What teams ask<span class="g">before a first call.</span></h2>
      <p class="ax-lede">Clear answers on edge deployment, standards coverage, cloud targets, and cross-platform retail/supply chain execution.</p>
    </div>
    <div class="v-faq">
      <div class="v-faq-item"><h3>Where does the Gateway run?</h3><p>As a Windows service inside the hospital or vendor network. Either the hospital IT team or the health tech vendor can manage it.</p></div>
      <div class="v-faq-item"><h3>Which formats does Auralane read?</h3><p>HL7 v2 over MLLP and bulk files, X12 EDI 837, 835, and 270/271, SFTP batches, custom payloads, and REST APIs.</p></div>
      <div class="v-faq-item"><h3>Where is the data delivered?</h3><p>To Azure Service Bus, Azure Blob Storage, or both—inside Auralane's managed cloud or your own Azure subscription.</p></div>
      <div class="v-faq-item"><h3>What does it cost?</h3><p>Pricing is tailored to the products, volumes, and deployment model you select. See <a class="v-inline-link" href="/healthcare/pricing">Healthcare Pricing</a> or <a class="v-inline-link" href="/contact">Book a demo</a>.</p></div>
      <div class="v-faq-item"><h3>Do you work on Manhattan Active and Blue Yonder together?</h3><p>Yes. Auralane implements either platform and integrates Manhattan Active and Blue Yonder environments side by side.</p></div>
    </div>
  </div>
</section>

<section class="ax-section" id="services" aria-labelledby="services-h">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Retail &amp; Supply Chain Engineering</span>
      <h2 class="ax-h2" id="services-h">Manhattan Active &amp; Blue Yonder<span class="g">implementation services.</span></h2>
      <p class="ax-lede">Auralane implements, modernizes, and integrates both platforms for retailers and distribution networks.</p>
    </div>
    <div class="v-split-even">
      <ul class="v-rows">
        <li><b>Warehouse management</b><p>Manhattan ActiveWarehouse and Blue Yonder Warehouse Management.</p></li>
        <li><b>Order management</b><p>Manhattan ActiveOrder and Blue Yonder Order Management.</p></li>
        <li><b>Stores and point of sale</b><p>Manhattan ActiveStore for checkout, pickup, and ship-from-store.</p></li>
        <li><b>Transportation</b><p>Manhattan ActiveTransportation and Blue Yonder Transportation Management.</p></li>
        <li><b>Planning</b><p>Manhattan ActivePlanning and Blue Yonder Retail Planning.</p></li>
      </ul>
      <figure class="v-photo-frame">
        <img src="/assets/img/photo-f25407621-960.webp" srcset="/assets/img/photo-f25407621-500.webp 500w, /assets/img/photo-f25407621-960.webp 960w" sizes="(max-width: 1023px) 100vw, 50vw" width="960" height="649" alt="A high-bay warehouse aisle with pallet racking and a reach truck" loading="lazy" decoding="async">
      </figure>
    </div>
  </div>
</section>`,
  },
  {
    path: "/leadership",
    title: "Srinivasan Cota | Leadership | AURALANE",
    description: "Srinivasan Cota leads merchandising, stores and supply chain technology programs on Manhattan and Blue Yonder platforms, from Goodlettsville, Tennessee.",
    content: `<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">Executive Leadership · Goodlettsville, Tennessee</span>
    <h1 class="ax-h1 mt-4 max-w-[24ch]" id="hero-h">Srinivasan Cota,<span class="mt-1.5 block text-[var(--accent)]">retail &amp; supply chain IT executive.</span></h1>
    <p class="ax-lede mt-5">Leads large-scale technology programs across merchandising, stores, and supply chain execution—pairing cloud modernization, master data discipline, and AI with measurable business outcomes.</p>
    <div class="ax-btn-row mt-8">
      <a class="ax-btn ax-btn-primary" href="/contact">Book a demo <span aria-hidden="true">→</span></a>
      <a class="ax-btn ax-btn-ghost" href="https://www.linkedin.com/in/cotas" rel="noopener">View LinkedIn Profile</a>
    </div>
  </div>
</section>

<section class="ax-section" id="expertise" aria-labelledby="expertise-h">
  <div class="ax-wrap v-split-wide">
    <div class="v-stack">
      <span class="ax-label">Core Expertise</span>
      <h2 class="ax-h2" id="expertise-h">Four areas of retail &amp; supply chain leadership.</h2>
      <ul class="v-rows">
        <li><b>Merchandising and unified commerce</b><p>Omnichannel programs aligning revenue, inventory visibility, and cross-channel fulfillment.</p></li>
        <li><b>Supply chain execution and planning</b><p>WMS, TMS, distribution, and demand planning delivering 20 to 30% faster fulfillment.</p></li>
        <li><b>Stores</b><p>Legacy hardware and point-of-sale modernization achieving more than 20% faster checkout.</p></li>
        <li><b>Cloud and AI</b><p>Cloud migration, enterprise data analytics, and AI-assisted IT modernization.</p></li>
      </ul>
    </div>
    <div class="ax-canvas-surface p-5">${platformHubDiagram}</div>
  </div>
</section>

<section class="ax-section kv-tint" id="lead" aria-label="Leadership">
  <div class="ax-wrap">
    <div class="v-callout">
      <span class="ax-label">Leadership, In His Words</span>
      <p class="v-callout-text">“I build and lead cross-functional teams that execute with precision. Whether leading a complex transformation or fixing an operational problem, I align people around <strong>a shared vision</strong>.”</p>
    </div>
  </div>
</section>

<section class="ax-section" id="recognition" aria-labelledby="recognition-h">
  <div class="ax-wrap v-split-wide v-split-wide--top">
    <div class="v-stack">
      <span class="ax-label">Recognition &amp; Credentials</span>
      <h2 class="ax-h2" id="recognition-h">Five awards for innovation and retail.</h2>
      <p class="ax-lede">Recognition earned across enterprise retail and supply chain delivery, alongside recent AI engineering certifications.</p>
      <a class="ax-arrow mt-2" href="https://www.linkedin.com/in/cotas" rel="noopener">Read full profile on LinkedIn</a>
    </div>
    <ul class="v-rows">
      <li><b>Hall of Fame Award</b><p>Outstanding performance in innovation.</p></li>
      <li><b>Product Champion</b><p>Contributions in general retail.</p></li>
      <li><b>Going Extra Mile Award</b><p>Outstanding performance in innovation.</p></li>
      <li><b>Leadership and commitment</b><p>Starting and growing the Oracle forum.</p></li>
      <li><b>Hall of Fame</b><p>Outstanding performance.</p></li>
      <li><b>Certificates</b><p>Claude 101 and Claude Code 101.</p></li>
    </ul>
  </div>
</section>`,
  },
  {
    path: "/credits",
    title: "Photograph Credits | AURALANE",
    description: "The photographers, licenses and source pages of the photographs on the AURALANE website.",
    content: `<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <a class="v-back-link" href="/"><span aria-hidden="true">←</span> Back to AURALANE</a>
    <span class="ax-label mt-4">Attribution</span>
    <h1 class="ax-h1 mt-3" id="credits-h">Photograph credits</h1>
    <p class="ax-lede mt-4">Source attributions and licenses for external photography used across the Auralane Solutions website.</p>
  </div>
</section>
<section class="ax-section" id="credits" aria-labelledby="credits-h">
  <div class="ax-wrap">
    <div class="ax-fcard max-w-[68ch]">
      <span class="ax-label">Warehouse Photography (/auralane)</span>
      <p><a class="v-inline-link" href="https://commons.wikimedia.org/wiki/File:Wollschl%C3%A4ger_Hochregal.jpg" rel="noopener">Wollschläger Gruppe</a> — licensed under <a class="v-inline-link" href="https://creativecommons.org/licenses/by-sa/3.0" rel="noopener">CC BY-SA 3.0</a>.</p>
    </div>
  </div>
</section>`,
  },
];
