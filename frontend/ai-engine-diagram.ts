// Interactive, theme-aware AI Engine & Cloud Infrastructure architecture diagram
// matching the flat node-and-connector style of the Auralane Healthcare Gateway UI.
export const AiEngineDiagram = `<div class="gw-canvas home-ai-canvas" data-ai-diagram>
  <div class="relative z-10 hidden sm:block">
    <div class="gw-stage">
      <svg viewBox="0 0 680 372" class="gw-svg" aria-hidden="true">
        <defs>
          <linearGradient id="home-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(63, 87, 216, 0)"/>
            <stop offset="50%" stop-color="#3f57d8"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <path d="M 196 68 C 244 68, 246 186, 286 186" class="gw-path-base"/>
        <path d="M 196 186 C 240 186, 246 186, 286 186" class="gw-path-base"/>
        <path d="M 196 304 C 244 304, 246 186, 286 186" class="gw-path-base"/>
        <path d="M 394 186 C 436 186, 440 132, 484 132" class="gw-path-base"/>
        <path d="M 394 186 C 436 186, 440 240, 484 240" class="gw-path-base"/>

        <path d="M 196 68 C 244 68, 246 186, 286 186" class="gw-path-active home-path-toggle" data-ai-path="0" style="opacity:0"/>
        <path d="M 196 68 C 244 68, 246 186, 286 186" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="0" style="opacity:0"/>
        <path d="M 196 186 C 240 186, 246 186, 286 186" class="gw-path-active home-path-toggle" data-ai-path="1" style="opacity:0"/>
        <path d="M 196 186 C 240 186, 246 186, 286 186" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="1" style="opacity:0"/>
        <path d="M 196 304 C 244 304, 246 186, 286 186" class="gw-path-active home-path-toggle" data-ai-path="2"/>
        <path d="M 196 304 C 244 304, 246 186, 286 186" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="2"/>

        <path d="M 394 186 C 436 186, 440 132, 484 132" class="gw-path-active home-path-toggle" data-ai-path="4"/>
        <path d="M 394 186 C 436 186, 440 132, 484 132" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="4"/>
        <path d="M 394 186 C 436 186, 440 240, 484 240" class="gw-path-active home-path-toggle" data-ai-path="5"/>
        <path d="M 394 186 C 436 186, 440 240, 484 240" class="gw-beam-pulse home-beam home-path-toggle" data-ai-pulse="5"/>
      </svg>

      <button type="button" class="gw-node" data-ai-node="0" aria-pressed="false" style="top:18.3%;left:0.5%;width:28.5%;transform:translateY(-50%)">
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M9 15h6"/></svg></span>
        <span class="min-w-0"><span class="block truncate text-[13.5px] font-semibold leading-tight text-[var(--text)]">Cloud Compute</span><span class="mt-0.5 block truncate text-[11.5px] text-[var(--grey)]">Server Infrastructure</span></span>
        <span class="gw-port -right-[4px] top-1/2 -translate-y-1/2" data-ai-port="0" aria-hidden="true"></span>
      </button>

      <button type="button" class="gw-node" data-ai-node="1" aria-pressed="false" style="top:50%;left:0.5%;width:28.5%;transform:translateY(-50%)">
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9.5 13 7.5 15l2 2M14.5 13l2 2-2 2"/></svg></span>
        <span class="min-w-0"><span class="block truncate text-[13.5px] font-semibold leading-tight text-[var(--text)]">Code &amp; APIs</span><span class="mt-0.5 block truncate text-[11.5px] text-[var(--grey)]">Application Interfaces</span></span>
        <span class="gw-port -right-[4px] top-1/2 -translate-y-1/2" data-ai-port="1" aria-hidden="true"></span>
      </button>

      <button type="button" class="gw-node is-active" data-ai-node="2" aria-pressed="true" style="top:81.7%;left:0.5%;width:28.5%;transform:translateY(-50%)">
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v13c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8v-13"/><path d="M4 12c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8"/></svg></span>
        <span class="min-w-0"><span class="block truncate text-[13.5px] font-semibold leading-tight text-[var(--text)]">Data Storage</span><span class="mt-0.5 block truncate text-[11.5px] text-[var(--grey)]">Database Clusters</span></span>
        <span class="gw-port -right-[4px] top-1/2 -translate-y-1/2 is-active" data-ai-port="2" aria-hidden="true"></span>
      </button>

      <div class="gw-hub-wrap" style="top:50%;left:50%;transform:translate(-50%,-50%)">
        <span class="gw-hub-ring gw-hub-ring-1" aria-hidden="true"></span>
        <span class="gw-hub-ring gw-hub-ring-2" aria-hidden="true"></span>
        <button type="button" class="gw-hub home-ai-hub" data-ai-node="3" aria-pressed="false" aria-label="AI Engine — Core Processing">
          <svg viewBox="0 0 36 36" fill="none" class="h-9 w-9" aria-hidden="true">
            <rect x="11" y="11" width="14" height="14" rx="3" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="1.75"/>
            <rect x="15" y="15" width="6" height="6" rx="1.2" fill="#38BDF8"/>
            <path d="M14.5 6.5V11M18 6.5V11M21.5 6.5V11M14.5 25v4.5M18 25v4.5M21.5 25v4.5M6.5 14.5H11M6.5 18H11M6.5 21.5H11M25 14.5h4.5M25 18h4.5M25 21.5h4.5" stroke="#60A5FA" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <span class="text-[13px] font-semibold tracking-tight text-white">AI Engine</span>
          <span class="text-[10.5px] text-slate-300" style="margin-top:-6px">Core Processing</span>
        </button>
      </div>

      <button type="button" class="gw-node" data-ai-node="4" aria-pressed="false" style="top:35.5%;right:0.5%;width:28.5%;transform:translateY(-50%)">
        <span class="gw-port -left-[4px] top-1/2 -translate-y-1/2 is-active" data-ai-port="4" aria-hidden="true"></span>
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/></svg></span>
        <span class="min-w-0"><span class="block truncate text-[13.5px] font-semibold leading-tight text-[var(--text)]">Security &amp; Trust</span><span class="mt-0.5 block truncate text-[11.5px] text-[var(--grey)]">Encrypted &amp; Governed</span></span>
      </button>

      <button type="button" class="gw-node" data-ai-node="5" aria-pressed="false" style="top:64.5%;right:0.5%;width:28.5%;transform:translateY(-50%)">
        <span class="gw-port -left-[4px] top-1/2 -translate-y-1/2 is-active" data-ai-port="5" aria-hidden="true"></span>
        <span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M3 3v18h18"/><rect x="7" y="13" width="3" height="5" rx=".5"/><rect x="12" y="10" width="3" height="8" rx=".5"/><rect x="17" y="6" width="3" height="12" rx=".5"/><path d="m7 9 4-3 3 2 5-4"/></svg></span>
        <span class="min-w-0"><span class="block truncate text-[13.5px] font-semibold leading-tight text-[var(--text)]">Analytics &amp; Metrics</span><span class="mt-0.5 block truncate text-[11.5px] text-[var(--grey)]">Performance Insights</span></span>
      </button>
    </div>
  </div>

  <div class="relative z-10 flex flex-col gap-3 sm:hidden">
    <div class="grid grid-cols-1 gap-2">
      <button type="button" class="gw-node" data-ai-node-mobile="0"><span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg></span><span class="min-w-0"><span class="block truncate text-[13px] font-semibold text-[var(--text)]">Cloud Compute</span><span class="block truncate text-[11px] text-[var(--grey)]">Server Infrastructure</span></span></button>
      <button type="button" class="gw-node" data-ai-node-mobile="1"><span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/></svg></span><span class="min-w-0"><span class="block truncate text-[13px] font-semibold text-[var(--text)]">Code &amp; APIs</span><span class="block truncate text-[11px] text-[var(--grey)]">Application Interfaces</span></span></button>
      <button type="button" class="gw-node is-active" data-ai-node-mobile="2"><span class="gw-node-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v13c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8v-13"/></svg></span><span class="min-w-0"><span class="block truncate text-[13px] font-semibold text-[var(--text)]">Data Storage</span><span class="block truncate text-[11px] text-[var(--grey)]">Database Clusters</span></span></button>
    </div>
    <div class="gw-hub-wrap self-center">
      <button type="button" class="gw-hub home-ai-hub" data-ai-node-mobile="3" aria-label="AI Engine — Core Processing"><span class="text-[13px] font-semibold text-white">AI Engine</span><span class="text-[10.5px] text-slate-300" style="margin-top:-6px">Core Processing</span></button>
    </div>
    <div class="grid grid-cols-2 gap-2">
      <button type="button" class="gw-node" data-ai-node-mobile="4"><span class="min-w-0"><span class="block truncate text-[12.5px] font-semibold text-[var(--text)]">Security &amp; Trust</span><span class="block truncate text-[10.5px] text-[var(--grey)]">Encrypted &amp; Governed</span></span></button>
      <button type="button" class="gw-node" data-ai-node-mobile="5"><span class="min-w-0"><span class="block truncate text-[12.5px] font-semibold text-[var(--text)]">Analytics &amp; Metrics</span><span class="block truncate text-[10.5px] text-[var(--grey)]">Performance Insights</span></span></button>
    </div>
  </div>

  <div class="gw-caption home-ai-caption" role="status" aria-live="polite">
    <div class="home-ai-status">
      <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--green)] shadow-[0_0_0_3px_rgba(5,150,105,0.2)]" aria-hidden="true"></span>
      <span class="font-mono text-[12px] font-medium text-[var(--text)]" data-ai-caption>System active · secure cloud compute, AI processing &amp; analytics operational</span>
    </div>
    <span class="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--grey)]">CLICK ANY COMPONENT TO INSPECT TELEMETRY</span>
  </div>
</div>`;
