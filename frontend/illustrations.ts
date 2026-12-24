// Minimal, theme-aware virtual architecture diagrams for the 3 industry cards on /.
// Designed to match the flat node-and-connector visual language of AiEngineDiagram and Gateway UI.

interface SectorDiagramSpec {
  id: string;
  left: [{ title: string; sub: string; icon: string }, { title: string; sub: string; icon: string }];
  hub: { title: string; sub: string; icon: string };
  right: [{ title: string; sub: string; icon: string }, { title: string; sub: string; icon: string }];
  status: string;
}

function renderSectorDiagram(spec: SectorDiagramSpec): string {
  const [l0, l1] = spec.left;
  const [r0, r1] = spec.right;
  return `<svg viewBox="0 0 360 184" class="sector-viz" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sv-hub-${spec.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="sv-line-${spec.id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="var(--accent)"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
  </defs>

  <!-- Smooth connector curves -->
  <path d="M 110 46 C 130 46, 130 78, 146 78" fill="none" stroke="var(--line-2)" stroke-width="1.6"/>
  <path d="M 110 110 C 130 110, 130 78, 146 78" fill="none" stroke="url(#sv-line-${spec.id})" stroke-width="2"/>
  <path d="M 214 78 C 230 78, 230 46, 250 46" fill="none" stroke="url(#sv-line-${spec.id})" stroke-width="2"/>
  <path d="M 214 78 C 230 78, 230 110, 250 110" fill="none" stroke="url(#sv-line-${spec.id})" stroke-width="2"/>

  <!-- Left top node -->
  <g transform="translate(8 24)">
    <rect width="102" height="44" rx="11" fill="var(--panel)" stroke="var(--line-2)" stroke-width="1.2"/>
    <rect x="7" y="8" width="28" height="28" rx="8" fill="var(--bg-2)" stroke="var(--line)" stroke-width="1"/>
    <g transform="translate(13 14)" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${l0.icon}</g>
    <text x="39" y="20" fill="var(--text)" font-family="var(--sans)" font-size="9.8" font-weight="600">${l0.title}</text>
    <text x="39" y="32.5" fill="var(--grey)" font-family="var(--sans)" font-size="8">${l0.sub}</text>
    <circle cx="102" cy="22" r="3" fill="var(--panel)" stroke="var(--line-2)" stroke-width="1.4"/>
  </g>

  <!-- Left bottom node (active) -->
  <g transform="translate(8 88)">
    <rect width="102" height="44" rx="11" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.4"/>
    <rect x="7" y="8" width="28" height="28" rx="8" fill="rgba(var(--accent-rgb), 0.12)" stroke="rgba(var(--accent-rgb), 0.35)" stroke-width="1"/>
    <g transform="translate(13 14)" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${l1.icon}</g>
    <text x="39" y="20" fill="var(--text)" font-family="var(--sans)" font-size="9.8" font-weight="600">${l1.title}</text>
    <text x="39" y="32.5" fill="var(--grey)" font-family="var(--sans)" font-size="8">${l1.sub}</text>
    <circle cx="102" cy="22" r="3.2" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.6"/>
  </g>

  <!-- Center virtual hub -->
  <g transform="translate(146 42)">
    <rect x="-7" y="-7" width="82" height="86" rx="20" fill="none" stroke="rgba(var(--accent-rgb), 0.25)" stroke-width="1.2"/>
    <rect x="-3" y="-3" width="74" height="78" rx="17" fill="none" stroke="rgba(var(--accent-rgb), 0.45)" stroke-width="1.2"/>
    <rect width="68" height="72" rx="14" fill="url(#sv-hub-${spec.id})" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
    <g transform="translate(22 10)" fill="none" stroke="#38bdf8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${spec.hub.icon}</g>
    <text x="34" y="49" text-anchor="middle" fill="#ffffff" font-family="var(--sans)" font-size="10.5" font-weight="600">${spec.hub.title}</text>
    <text x="34" y="61" text-anchor="middle" fill="#94a3b8" font-family="var(--sans)" font-size="8">${spec.hub.sub}</text>
  </g>

  <!-- Right top node -->
  <g transform="translate(250 24)">
    <rect width="102" height="44" rx="11" fill="var(--panel)" stroke="var(--line-2)" stroke-width="1.2"/>
    <rect x="7" y="8" width="28" height="28" rx="8" fill="var(--bg-2)" stroke="var(--line)" stroke-width="1"/>
    <g transform="translate(13 14)" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${r0.icon}</g>
    <text x="39" y="20" fill="var(--text)" font-family="var(--sans)" font-size="9.8" font-weight="600">${r0.title}</text>
    <text x="39" y="32.5" fill="var(--grey)" font-family="var(--sans)" font-size="8">${r0.sub}</text>
    <circle cx="0" cy="22" r="3.2" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.6"/>
  </g>

  <!-- Right bottom node -->
  <g transform="translate(250 88)">
    <rect width="102" height="44" rx="11" fill="var(--panel)" stroke="var(--line-2)" stroke-width="1.2"/>
    <rect x="7" y="8" width="28" height="28" rx="8" fill="var(--bg-2)" stroke="var(--line)" stroke-width="1"/>
    <g transform="translate(13 14)" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${r1.icon}</g>
    <text x="39" y="20" fill="var(--text)" font-family="var(--sans)" font-size="9.8" font-weight="600">${r1.title}</text>
    <text x="39" y="32.5" fill="var(--grey)" font-family="var(--sans)" font-size="8">${r1.sub}</text>
    <circle cx="0" cy="22" r="3.2" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.6"/>
  </g>

  <!-- Bottom telemetry status pill -->
  <g transform="translate(18 148)">
    <rect width="324" height="26" rx="13" fill="var(--panel)" stroke="var(--line)" stroke-width="1"/>
    <circle cx="16" cy="13" r="3.8" fill="var(--green)"/>
    <text x="27" y="16.2" fill="var(--text-2)" font-family="var(--mono)" font-size="8.8" font-weight="500">${spec.status}</text>
  </g>
</svg>`;
}

export const hospital = renderSectorDiagram({
  id: 'hc',
  left: [
    {
      title: 'HL7 / MLLP',
      sub: 'Clinical Feeds',
      icon: '<path d="M1 8h3l2-5 3 10 2-5h4"/>',
    },
    {
      title: 'X12 EDI',
      sub: '837 · 835 · 270',
      icon: '<rect x="2" y="1" width="12" height="14" rx="2"/><path d="M5 5h6M5 8h6M5 11h4"/>',
    },
  ],
  hub: {
    title: 'Gateway',
    sub: 'Clinical Hub',
    icon: '<path d="M12 3v18M3 12h18"/><rect x="4" y="4" width="16" height="16" rx="4"/>',
  },
  right: [
    {
      title: 'FHIR R4',
      sub: 'Normalized API',
      icon: '<ellipse cx="8" cy="3.5" rx="6" ry="2.2"/><path d="M2 3.5v9c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2v-9"/><path d="M2 8c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2"/>',
    },
    {
      title: 'Claims AI',
      sub: 'RCM Insights',
      icon: '<path d="M2 14V9M6 14V6M10 14V8M14 14V3"/><path d="M2 7l4-3 4 2 4-4"/>',
    },
  ],
  status: 'Active · HL7, FHIR R4 &amp; X12 governed exchange',
});

export const store = renderSectorDiagram({
  id: 'rt',
  left: [
    {
      title: 'Online',
      sub: 'Web &amp; Mobile',
      icon: '<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2a9 9 0 0 1 0 12M8 2a9 9 0 0 0 0 12"/>',
    },
    {
      title: 'Store POS',
      sub: 'ActiveStore',
      icon: '<rect x="1.5" y="3.5" width="13" height="9" rx="1.8"/><path d="M1.5 6.8h13M4.5 9.8h3"/>',
    },
  ],
  hub: {
    title: 'OMS Hub',
    sub: 'Retail Core',
    icon: '<path d="M5 8V6a7 7 0 0 1 14 0v2"/><rect x="3" y="8" width="18" height="13" rx="3"/><path d="M9 12v2M15 12v2"/>',
  },
  right: [
    {
      title: 'Inventory',
      sub: 'Live Stock',
      icon: '<rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/>',
    },
    {
      title: 'Fulfill',
      sub: 'Pickup &amp; Ship',
      icon: '<path d="M8 1.5 14 4.8v6.4L8 14.5 2 11.2V4.8Z"/><path d="M2 4.8 8 8l6-3.2M8 8v6.5"/>',
    },
  ],
  status: 'Active · omnichannel orders &amp; store sync',
});

export const warehouse = renderSectorDiagram({
  id: 'sc',
  left: [
    {
      title: 'Inbound',
      sub: 'Dock &amp; ASN',
      icon: '<path d="M8 2v9M4.5 7.5 8 11l3.5-3.5"/><path d="M2 13.5h12"/>',
    },
    {
      title: 'Warehouse',
      sub: 'Active WMS',
      icon: '<path d="M2 5.5 8 2l6 3.5v8.5H2Z"/><path d="M5 14V9.5h6V14"/>',
    },
  ],
  hub: {
    title: 'WMS / TMS',
    sub: 'Flow Engine',
    icon: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a3 3 0 0 1 3 3v6.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.5 18H13"/>',
  },
  right: [
    {
      title: 'Carriers',
      sub: 'Fleet &amp; Loads',
      icon: '<rect x="1.5" y="4" width="9" height="7" rx="1"/><path d="M10.5 6.5h2.8L15 8.8V11h-4.5"/><circle cx="4.5" cy="12.5" r="1.5"/><circle cx="12.5" cy="12.5" r="1.5"/>',
    },
    {
      title: 'Dispatch',
      sub: 'Live Routing',
      icon: '<path d="M8 14s5-4.4 5-8a5 5 0 1 0-10 0c0 3.6 5 8 5 8Z"/><circle cx="8" cy="6" r="1.8"/>',
    },
  ],
  status: 'Active · warehouse, loads &amp; carrier tracking',
});
