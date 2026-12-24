// Interactive, theme-aware Auralane Platform & MDM/Governance hero visual
// connecting Healthcare, Retail & Supply Chain systems through governed master data to Cloud Apps & AI Analytics.
export const AiEngineDiagram = `<div class="gw-canvas home-ai-canvas" data-ai-diagram>
  <div class="relative z-10 hidden sm:block">
    <div class="gw-stage home-ai-stage">
      <svg viewBox="0 0 720 372" class="gw-svg" aria-hidden="true">
        <defs>
          <linearGradient id="home-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(63, 87, 216, 0)"/>
            <stop offset="50%" stop-color="#3f57d8"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <path d="M 227 68 C 266 68, 268 186, 301 186" class="gw-path-base"/>
        <path d="M 227 186 C 262 186, 268 186, 301 186" class="gw-path-base"/>
        <path d="M 227 304 C 266 304, 268 186, 301 186" class="gw-path-base"/>
        <path d="M 419 186 C 454 186, 458 132, 493 132" class="gw-path-base"/>
        <path d="M 419 186 C 454 186, 458 240, 493 240" class="gw-path-base"/>

        <path d="M 227 68 C 266 68, 268 186, 301 186" class="gw-path-active home-path-toggle" data-ai-path="0" style="opacity:0"/>
        <path d="M 227 68 C 266 68, 268 186, 301 186" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="0" style="opacity:0"/>
        <path d="M 227 186 C 262 186, 268 186, 301 186" class="gw-path-active home-path-toggle" data-ai-path="1" style="opacity:0"/>
        <path d="M 227 186 C 262 186, 268 186, 301 186" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="1" style="opacity:0"/>
        <path d="M 227 304 C 266 304, 268 186, 301 186" class="gw-path-active home-path-toggle" data-ai-path="2"/>
        <path d="M 227 304 C 266 304, 268 186, 301 186" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="2"/>

        <path d="M 419 186 C 454 186, 458 132, 493 132" class="gw-path-active home-path-toggle" data-ai-path="4"/>
        <path d="M 419 186 C 454 186, 458 132, 493 132" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="4"/>
        <path d="M 419 186 C 454 186, 458 240, 493 240" class="gw-path-active home-path-toggle" data-ai-path="5"/>
        <path d="M 419 186 C 454 186, 458 240, 493 240" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="5"/>
      </svg>

      <button type="button" class="gw-node home-ai-node" data-ai-node="0" aria-pressed="false" style="top:18.3%;left:0.5%;width:31%;transform:translateY(-50%)">
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M22 12h-2.5a2 2 0 0 0-1.9 1.5l-2.4 8.3a.25.25 0 0 1-.5 0L9.2 2.2a.25.25 0 0 0-.5 0L6.4 10.5A2 2 0 0 1 4.5 12H2"/></svg></span>
        <span class="min-w-0"><span class="block text-[13px] font-semibold leading-tight text-[var(--text)]">Clinical Systems</span><span class="mt-0.5 block text-[11px] text-[var(--grey)]">Healthcare Exchange</span></span>
        <span class="gw-port -right-[4px] top-1/2 -translate-y-1/2" data-ai-port="0" aria-hidden="true"></span>
      </button>

      <button type="button" class="gw-node home-ai-node" data-ai-node="1" aria-pressed="false" style="top:50%;left:0.5%;width:31%;transform:translateY(-50%)">
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M6 8V6a6 6 0 0 1 12 0v2"/><rect x="3" y="8" width="18" height="13" rx="2.5"/><path d="M9 12v2M15 12v2"/></svg></span>
        <span class="min-w-0"><span class="block text-[13px] font-semibold leading-tight text-[var(--text)]">Store &amp; Orders</span><span class="mt-0.5 block text-[11px] text-[var(--grey)]">Retail &amp; Commerce</span></span>
        <span class="gw-port -right-[4px] top-1/2 -translate-y-1/2" data-ai-port="1" aria-hidden="true"></span>
      </button>

      <button type="button" class="gw-node home-ai-node is-active" data-ai-node="2" aria-pressed="true" style="top:81.7%;left:0.5%;width:31%;transform:translateY(-50%)">
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><rect x="1.5" y="5" width="13" height="10" rx="1.5"/><path d="M14.5 8.5h4l3 3.5V15h-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></svg></span>
        <span class="min-w-0"><span class="block text-[13px] font-semibold leading-tight text-[var(--text)]">Warehouse &amp; TMS</span><span class="mt-0.5 block text-[11px] text-[var(--grey)]">Supply Chain &amp; Fleet</span></span>
        <span class="gw-port -right-[4px] top-1/2 -translate-y-1/2 is-active" data-ai-port="2" aria-hidden="true"></span>
      </button>

      <div class="gw-hub-wrap" style="top:50%;left:50%;transform:translate(-50%,-50%)">
        <span class="gw-hub-ring gw-hub-ring-1" aria-hidden="true"></span>
        <span class="gw-hub-ring gw-hub-ring-2" aria-hidden="true"></span>
        <button type="button" class="gw-hub home-ai-hub" data-ai-node="3" aria-pressed="false" aria-label="Data &amp; AI Core — MDM &amp; Governance">
          <svg viewBox="0 0 36 36" fill="none" class="h-9 w-9" aria-hidden="true">
            <ellipse cx="18" cy="10" rx="10" ry="3.8" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="1.7"/>
            <path d="M8 10v16c0 2.1 4.48 3.8 10 3.8s10-1.7 10-3.8V10" stroke="#60A5FA" stroke-width="1.7"/>
            <path d="M8 18c0 2.1 4.48 3.8 10 3.8s10-1.7 10-3.8" stroke="#38BDF8" stroke-width="1.6"/>
            <circle cx="26.5" cy="26.5" r="5" fill="#151e29" stroke="#34D399" stroke-width="1.6"/>
            <path d="m24.5 26.5 1.4 1.4 2.7-2.7" stroke="#34D399" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="text-[12.5px] font-semibold tracking-tight text-white">Data &amp; AI Core</span>
          <span class="text-[10px] text-slate-300" style="margin-top:-6px">MDM &amp; Governance</span>
        </button>
      </div>

      <button type="button" class="gw-node home-ai-node" data-ai-node="4" aria-pressed="false" style="top:35.5%;right:0.5%;width:31%;transform:translateY(-50%)">
        <span class="gw-port -left-[4px] top-1/2 -translate-y-1/2 is-active" data-ai-port="4" aria-hidden="true"></span>
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg></span>
        <span class="min-w-0"><span class="block text-[13px] font-semibold leading-tight text-[var(--text)]">Cloud &amp; Apps</span><span class="mt-0.5 block text-[11px] text-[var(--grey)]">Digital Platforms</span></span>
      </button>

      <button type="button" class="gw-node home-ai-node" data-ai-node="5" aria-pressed="false" style="top:64.5%;right:0.5%;width:31%;transform:translateY(-50%)">
        <span class="gw-port -left-[4px] top-1/2 -translate-y-1/2 is-active" data-ai-port="5" aria-hidden="true"></span>
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M3 3v18h18"/><rect x="7" y="13" width="3" height="5" rx=".5"/><rect x="12" y="10" width="3" height="8" rx=".5"/><rect x="17" y="6" width="3" height="12" rx=".5"/><path d="m7 9 4-3 3 2 5-4"/></svg></span>
        <span class="min-w-0"><span class="block text-[13px] font-semibold leading-tight text-[var(--text)]">AI &amp; Analytics</span><span class="mt-0.5 block text-[11px] text-[var(--grey)]">Trusted Insights</span></span>
      </button>
    </div>
  </div>

  <div class="relative z-10 flex flex-col gap-3 sm:hidden">
    <div class="grid grid-cols-1 gap-2">
      <button type="button" class="gw-node" data-ai-node-mobile="0"><span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true"><path d="M22 12h-2.5a2 2 0 0 0-1.9 1.5l-2.4 8.3a.25.25 0 0 1-.5 0L9.2 2.2a.25.25 0 0 0-.5 0L6.4 10.5A2 2 0 0 1 4.5 12H2"/></svg></span><span class="min-w-0"><span class="block text-[13px] font-semibold text-[var(--text)]">Clinical Systems</span><span class="block text-[11px] text-[var(--grey)]">Healthcare Exchange</span></span></button>
      <button type="button" class="gw-node" data-ai-node-mobile="1"><span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true"><path d="M6 8V6a6 6 0 0 1 12 0v2"/><rect x="3" y="8" width="18" height="13" rx="2.5"/></svg></span><span class="min-w-0"><span class="block text-[13px] font-semibold text-[var(--text)]">Store &amp; Orders</span><span class="block text-[11px] text-[var(--grey)]">Retail &amp; Commerce</span></span></button>
      <button type="button" class="gw-node is-active" data-ai-node-mobile="2"><span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true"><rect x="1.5" y="5" width="13" height="10" rx="1.5"/><path d="M14.5 8.5h4l3 3.5V15h-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></svg></span><span class="min-w-0"><span class="block text-[13px] font-semibold text-[var(--text)]">Warehouse &amp; TMS</span><span class="block text-[11px] text-[var(--grey)]">Supply Chain &amp; Fleet</span></span></button>
    </div>
    <div class="gw-hub-wrap self-center">
      <button type="button" class="gw-hub home-ai-hub" data-ai-node-mobile="3" aria-label="Data &amp; AI Core — MDM &amp; Governance"><span class="text-[12.5px] font-semibold text-white">Data &amp; AI Core</span><span class="text-[10px] text-slate-300" style="margin-top:-6px">MDM &amp; Governance</span></button>
    </div>
    <div class="grid grid-cols-2 gap-2">
      <button type="button" class="gw-node" data-ai-node-mobile="4"><span class="min-w-0"><span class="block text-[12.5px] font-semibold text-[var(--text)]">Cloud &amp; Apps</span><span class="block text-[10.5px] text-[var(--grey)]">Digital Platforms</span></span></button>
      <button type="button" class="gw-node" data-ai-node-mobile="5"><span class="min-w-0"><span class="block text-[12.5px] font-semibold text-[var(--text)]">AI &amp; Analytics</span><span class="block text-[10.5px] text-[var(--grey)]">Trusted Insights</span></span></button>
    </div>
  </div>

  <div class="gw-caption home-ai-caption" role="status" aria-live="polite">
    <div class="home-ai-status">
      <span class="home-ai-dot" aria-hidden="true"></span>
      <span class="font-mono text-[12px] font-medium text-[var(--text)]" data-ai-caption>System active · governed master data, cloud platforms &amp; AI analytics operational</span>
    </div>
    <span class="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--grey)]">CLICK ANY COMPONENT TO INSPECT TELEMETRY</span>
  </div>
</div>`;
