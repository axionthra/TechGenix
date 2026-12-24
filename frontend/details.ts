const detailTokens = `<meta name="site-kind" content="software">
<meta name="page-type" content="software">
<link rel="stylesheet" href="/assets/axionethra.css?v=20261224f">
<link rel="stylesheet" href="/assets/system.css">
<link rel="stylesheet" href="/assets/motion/motion.css">
<style>
:root {
  --p-bg: #ffffff; --p-surface: #f4f7fb; --p-ink: #0f172a; --p-muted: #5b687c;
  --p-accent: #3f57d8; --p-accent-ink: #ffffff; --p-action: #3f57d8; --p-action-ink: #ffffff;
  --p-inv-bg: #151a23; --p-inv-surface: #222833; --p-inv-ink: #ffffff; --p-inv-muted: #94a3b8;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #151a23; --p-inv-action: #ffffff; --p-inv-action-ink: #151a23;
  --font-display: var(--sans);
  --font-text: var(--sans);
  --font-mono: var(--mono);
  --display-weight: 600;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.035em;
  --ly-scale: 0.98;
}
html[data-theme="dark"] {
  --p-bg: #0b111d; --p-surface: #141d2e; --p-ink: #f1f5f9; --p-muted: #94a3b8;
  --p-accent: #6382ff; --p-accent-ink: #ffffff; --p-action: #6382ff; --p-action-ink: #ffffff;
  --p-inv-bg: #070b14; --p-inv-surface: #101827; --p-inv-ink: #f8fafc; --p-inv-muted: #94a3b8;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #070b14; --p-inv-action: #ffffff; --p-inv-action-ink: #070b14;
}
/* Sticky header (.tg) is in-flow; keep sections auto-height and never collapse .fill flex-basis to 0 so content never overlaps the footer. */
:where(main > :is(section, .section)) { display: flex; flex-direction: column; }
main > :is(section, .section) { height: auto; min-height: calc(var(--h, 1) * 100svh); }
main > :is(section, .section) > :is(.wrap, .container) { flex: 1 0 auto; height: auto; min-height: 0; }
main > :is(section, .section) > .wrap > .fill { flex: 1 0 auto; min-height: auto; }
main > :is(.hero, .section--hero) { height: auto; min-height: calc(100svh - 80px); padding-top: var(--hgap); }
main > .section#demo, main > .section#credits { min-height: auto; padding-block: clamp(48px, 6vw, 88px); }
main > .section#demo .grid { align-items: start; }
main > .section#demo .card { background: var(--panel); border-color: var(--line); box-shadow: var(--shadow-card); }
p .link { min-height: auto; display: inline; }
</style>`;

const contactStyles = `${detailTokens}
<link rel="stylesheet" href="/assets/navigation.css?v=20261224f">`;

const creditsStyles = `${detailTokens}
<style>
  .credits-list { max-width: 68ch; }
  .credits-list .credits-back { margin-bottom: var(--s-5); }
  .credits-list ul { margin-top: var(--s-5); padding-left: 1.25rem; display: grid; gap: var(--s-3); }
  .credits-list li a { color: var(--p-action); text-decoration: underline; text-underline-offset: 3px; }
</style>
<link rel="stylesheet" href="/assets/navigation.css?v=20261224f">`;

const leadershipStyles = `${detailTokens}
<link rel="stylesheet" href="/assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="/assets/icons/icon.css">
<link rel="stylesheet" href="/assets/diagrams/diagram.css">
<script src="/assets/detail-boot.js"></script>
<script src="/assets/backgrounds/backgrounds.js"></script>
<link rel="modulepreload" href="/assets/moments/moments.js">
<link rel="modulepreload" href="/assets/moments/lib.js">
<link rel="modulepreload" href="/assets/moments/word-highlight/moment.js">
<link rel="stylesheet" href="/assets/navigation.css?v=20261224f">`;

const auralaneStyles = `${detailTokens}
<link rel="stylesheet" href="/assets/ui/cards.css">
<link rel="stylesheet" href="/assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="/assets/layout/layout.css">
<link rel="stylesheet" href="/assets/icons/icon.css">
<link rel="stylesheet" href="/assets/ui/base.css">
<link rel="stylesheet" href="/assets/ui/window/fragment.css">
<link rel="stylesheet" href="/assets/ui/pipeline-board/fragment.css">
<link rel="stylesheet" href="/assets/ui/code/fragment.css">
<link rel="stylesheet" href="/assets/ui/checklist/fragment.css">
<link rel="stylesheet" href="/assets/ui/notify/fragment.css">
<link rel="stylesheet" href="/assets/ui/stat/fragment.css">
<link rel="stylesheet" href="/assets/ui/toggles/fragment.css">
<link rel="stylesheet" href="/assets/diagrams/diagram.css">
<script src="/assets/detail-boot.js"></script>
<script src="/assets/backgrounds/backgrounds.js"></script>
<link rel="modulepreload" href="/assets/moments/moments.js">
<link rel="modulepreload" href="/assets/moments/lib.js">
<link rel="modulepreload" href="/assets/moments/word-highlight/moment.js">
<link rel="modulepreload" href="/assets/moments/iris-opens/moment.js">
<style>
  .hw { background: #fff; color: var(--p-ink); border-radius: 12px; overflow: hidden; font: 400 14px/1.4 var(--font-text); box-shadow: 0 0 0 1px rgb(0 0 0 / .1), 0 30px 70px -30px rgb(0 0 0 / .28); }
  .hw__bar { display: flex; align-items: center; gap: 10px; height: 40px; padding: 0 14px; border-bottom: 1px solid rgb(7 18 43 / .08); font-size: 13px; color: var(--p-muted); }
  .hw__bar b { color: var(--p-ink); font-weight: 500; }
  .hw__bar .sp { flex: 1; }
  .hw__dots { display: flex; gap: 6px; } .hw__dots i { width: 10px; height: 10px; border-radius: 50%; background: #dfe4ea; }
  .hw__body { display: grid; grid-template-columns: 250px minmax(0, 1fr); min-height: 420px; }
  .hw__list { border-right: 1px solid rgb(7 18 43 / .08); padding: 10px; display: grid; align-content: start; gap: 2px; }
  .hw__q { height: 34px; margin-bottom: 6px; border-radius: 9px; background: var(--p-surface); display: flex; align-items: center; padding: 0 10px; color: var(--p-muted); font-size: 13px; }
  .hw__t { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 1px 10px; padding: 9px 8px; border-radius: 9px; font-size: 13px; }
  .hw__t.is-on { background: var(--p-surface); }
  .hw__t b { font-weight: 500; } .hw__t time { color: var(--p-muted); }
  .hw__t span { grid-column: 1 / -1; color: var(--p-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .hw__chat { display: grid; gap: 8px; align-content: start; padding: 14px 18px; }
  .hw__msg { max-width: 86%; padding: 10px 14px; border-radius: 16px; background: var(--p-surface); line-height: 1.45; border-bottom-left-radius: 6px; }
  .hw__msg--me { justify-self: end; background: var(--p-ink); color: #fff; border-radius: 16px; border-bottom-right-radius: 6px; }
  .hw__msg small { margin-left: 8px; font-size: 13px; color: var(--p-muted); white-space: nowrap; }
  .hw__tool { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--p-muted); }
  .hw__tool::before { content: ""; width: 12px; height: 12px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; }
  .hw__acts { display: flex; gap: 8px; }
  .hw__acts span { height: 30px; padding: 0 12px; border-radius: var(--r-btn); display: inline-flex; align-items: center; font-size: 13px; font-weight: 500; background: var(--p-action); color: #fff; }
  .hw__acts span + span { background: var(--p-surface); color: var(--p-ink); }
  @media (max-width: 639px) {
    .hw__body { grid-template-columns: minmax(0, 1fr); } .hw__list, .hw__tool, .hw__msg small, .hw__bar .sp ~ span { display: none; }
    .hw__chat { font-size: 13px; padding: 12px 14px; }
  }

  .app.ui { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); margin-top: var(--s-7); background: var(--u-bg); border: 1px solid var(--u-border); border-radius: var(--u-r); box-shadow: var(--u-shadow); }
  .app > .app__pane { position: relative; min-width: 0; min-height: 0; overflow: hidden; }
  .app > .app__pane + .app__pane { border-left: 1px solid var(--u-line); }
  .app > .app__pane > .ui-panel { width: 100%; border: 0; border-radius: 0; box-shadow: none; }
  .app > .app__pane::after { content: ""; position: absolute; inset: auto 0 0 0; height: 64px; background: linear-gradient(transparent, var(--u-bg)); pointer-events: none; }
  @media (min-width: 1024px) and (max-width: 1279px) { .app.ui { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); } }
  @media (max-width: 1023px) {
    .app.ui { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
    .app > .app__pane--list { max-height: 252px; }
    .app > .app__pane--list::after { display: none; }
    .app .ui-win__side { display: none; }
    .app .ui-win__body { grid-template-columns: minmax(0, 1fr); }
    .app > .app__pane + .app__pane { border-left: 0; border-top: 1px solid var(--u-line); }
  }
  @media (max-width: 639px) {
    .app.ui { grid-template-rows: minmax(0, 1fr); }
    .app > .app__pane--list { display: none; }
    .app > .app__pane + .app__pane { border-top: 0; }
  }

  .hero--centred .hero__lead { color: var(--ink); }
  #products .panel, #operations .panel { --p-h: 400px; }
  @media (min-width: 640px) and (max-width: 1023px) { #products, #operations { --h: 2; } #operations .panel { --p-h: 330px; } }
  @media (max-width: 639px) {
    #products .card:first-child .panel { --p-h: 565px; }
    #products .card:last-child .panel { --p-h: 310px; }
    #operations .panel { --p-h: 250px; }
    #services .frame--photo { max-height: 640px; } #services .rows > li { padding-block: var(--s-5); }
    #products .ui-code__ln { white-space: pre-wrap; word-break: break-all; }
    #products .ui-code__tab + .ui-code__tab, #products .ui-code__chip { display: none; }
  }
</style>
<link rel="stylesheet" href="/assets/navigation.css?v=20261224f">`;

const detailCoreScripts = `<script type="module" src="/assets/system.js"></script>
<script type="module" src="/assets/motion/motion.js"></script>`;

const detailDiagramScripts = `${detailCoreScripts}
<script type="module" src="/assets/diagrams/mount.js"></script>`;

const detailFullScripts = `${detailCoreScripts}
<script type="module" src="/assets/layout/layout.js"></script>
<script type="module" src="/assets/diagrams/mount.js"></script>`;

export const details = [
  {path: "/contact", title: "Book a demo | AURALANE", description: "Request an Auralane architecture briefing or healthcare demo.", styles: contactStyles, content: `<section class="section" id="demo" aria-labelledby="demo-h" style="--hm: 2">
    <div class="wrap">
      <div class="grid fill">
        <div class="span-5 stack-4">
          <h1 id="demo-h">Book an Auralane demo</h1>
          <p class="t-lead">Tell us which systems you need to connect. An engineer will show how Auralane processes sample messages like yours.</p>
          <ul class="rows">
            <li><span class="rows__name">Bring a feed</span><p>Synthetic HL7 or X12 files are enough for a first look.</p></li>
            <li><span class="rows__name">Ask about your network</span><p>We cover the Gateway install, senders and Azure delivery.</p></li>
            <li><span class="rows__name">Retail and supply chain</span><p>Use the same form for Manhattan Active or Blue Yonder work.</p></li>
            <li><span class="rows__name">Direct email</span><p>Prefer email? Write to <a class="link" href="mailto:info@auralanesolutions.com">info@auralanesolutions.com</a>.</p></li>
          </ul>
        </div>
        <div class="card span-6 start-7 m-nolift">
          <form class="form" action="mailto:info@auralanesolutions.com" method="post" enctype="text/plain" data-endpoint="" data-sent="Your demo request is in." novalidate>
            <div class="field"><label for="f-name">Name</label>
              <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-err">
              <p class="field__error" id="f-name-err" hidden>Write your name.</p></div>
            <div class="field"><label for="f-email">Work email</label>
              <input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="f-email-err">
              <p class="field__error" id="f-email-err" hidden>Write an email address with an @.</p></div>
            <div class="field field--full"><label for="f-org">Organization</label>
              <input id="f-org" name="organization" type="text" autocomplete="organization" required aria-describedby="f-org-err">
              <p class="field__error" id="f-org-err" hidden>Write the name of your hospital or company.</p></div>
            <div class="field field--full"><label for="f-topic">Topic</label>
              <select id="f-topic" name="topic"><option>Auralane for healthcare</option><option>Manhattan Active implementation</option><option>Blue Yonder implementation</option></select></div>
            <div class="field field--full"><label for="f-need">Systems to connect</label>
              <textarea id="f-need" name="systems" rows="7" required aria-describedby="f-need-err"></textarea>
              <p class="field__error" id="f-need-err" hidden>Write the systems you want to connect.</p></div>
            <div class="btn-row"><button class="btn btn--primary" type="submit">Book a demo</button></div>
            <p class="form__status" role="status" data-form-status></p>
          </form>
        </div>
      </div>
    </div>
  </section>`, scripts: detailCoreScripts},
  {path: "/auralane", title: `AURALANE | Healthcare Data Exchange &amp; Supply Chain`, description: `Auralane connects healthcare systems using HL7 v2, X12 EDI and FHIR R4. Our retail team implements Manhattan Active and Blue Yonder.`, styles: auralaneStyles, content: `<section class="hero hero--centred" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text">
      <div class="hero__c">
        <a class="pill" href="#products"><span>Auralane Healthcare</span><span class="muted">See the five products</span></a>
        <h1 id="hero-h">Healthcare data exchange software</h1>
        <p class="hero__lead">Auralane moves HL7 v2, X12 EDI and FHIR R4 data between hospitals, labs and health tech vendors, with every message tracked.</p>
        <div class="btn-row"><a class="btn btn--primary" href="/contact">Book a demo</a><a class="btn btn--secondary" href="#platform">See the platform</a></div>
      </div>
      <div class="hero__window" data-fx="fluted-glass" data-fx-seed="7" role="region" aria-label="Auralane AI explaining why 14 lab results were held overnight and offering a retry for approval">
        <div class="ly-piece hw" aria-hidden="true">
          <div class="hw__bar"><span class="hw__dots"><i></i><i></i><i></i></span><span><b>Auralane AI</b> · Exceptions</span><span class="sp"></span><span>Gateway · Northside lab</span></div>
          <div class="hw__body">
            <div class="hw__list">
              <div class="hw__q">Search exceptions</div>
              <div class="hw__t is-on"><b>14 results held</b><time>02:14</time><span>ORU^R01 · sender LAB-02</span></div>
              <div class="hw__t"><b>Remittance unmatched</b><time>01:40</time><span>835 · 3 payments</span></div>
              <div class="hw__t"><b>Retry delivered</b><time>00:52</time><span>ADT^A08 · Admissions</span></div>
            </div>
            <div class="hw__chat" data-ly-steps="900">
              <div class="hw__msg hw__msg--me">Why were 14 lab results held overnight?</div>
              <div class="hw__tool" data-step>Reading 14 ORU^R01 messages and their evidence</div>
              <div class="hw__msg" data-step>All 14 came from LAB-02 with an empty MSH-9, so validation held them in the outbox. Nothing was lost. Retry them once the sender is corrected.<small>Draft · 3 records</small></div>
              <div class="hw__acts" data-step><span>Approve retry</span><span>Open evidence</span></div>
            </div>
          </div>
        </div>
      </div>
    </div></div>
  </section>

  <section class="section" id="platform" aria-labelledby="platform-h">
    <div class="wrap">
      <div class="grid grid--top">
        <h2 class="span-5" id="platform-h">A platform that tracks every message</h2>
        <p class="span-6 start-7 t-lead">Auralane receives a message, validates it, maps it to FHIR R4 and delivers it. Each step leaves evidence you can inspect, retry or hand to a person. <a class="link" href="#products">See the five products</a></p>
      </div>
      <div class="ui app fill" role="region" aria-label="Auralane message tracking preview: a list of healthcare messages beside one lab result moving through intake, validation, transformation, FHIR checks and delivery" data-ui-pause-host>
        <div class="app__pane app__pane--list" aria-hidden="true">
          <div class="ui ui-panel ui-win" data-ui="window" data-open="Received" data-work="Routing" data-done="Delivered">
            <div class="ui-win__bar">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ui-win__crumb">Messages <i>/</i> <b>Today</b></span>
              <span class="ui-spacer"></span>
              <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
            </div>
            <div class="ui-win__body">
              <div class="ui-win__side" aria-hidden="true">
                <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>Today<em>1,204</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>Retrying<em>3</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg>Held<em>14</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>Delivered</span>
                <span class="ui-win__label">Types</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>HL7</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>X12</span>
              </div>
              <div class="ui-win__main">
                <div class="ui-win__cols" aria-hidden="true"><span>Source</span><span>Message</span><span>Status</span><span>Age</span></div>
                <ul class="ui-win__rows">
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">LB</span><span class="ui-win__who">Northside lab</span><span class="ui-win__sub">ORU^R01 · result 88213</span><span class="ui-win__st" data-st>Received</span><span class="ui-win__age">1m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">AD</span><span class="ui-win__who">Admissions</span><span class="ui-win__sub">ADT^A01 · admit</span><span class="ui-win__st" data-st>Received</span><span class="ui-win__age">2m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="4">BL</span><span class="ui-win__who">Billing</span><span class="ui-win__sub">837 · 42 claims</span><span class="ui-win__st" data-st>Received</span><span class="ui-win__age">4m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="2">LB</span><span class="ui-win__who">LAB-02</span><span class="ui-win__sub">ORU^R01 · MSH-9 empty</span><span class="ui-win__st is-you" data-st>Held</span><span class="ui-win__age">6m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="5">SC</span><span class="ui-win__who">Scheduling</span><span class="ui-win__sub">SIU^S12 · new slot</span><span class="ui-win__st is-done" data-st>Delivered</span><span class="ui-win__age">7m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">PY</span><span class="ui-win__who">Payer route</span><span class="ui-win__sub">835 · remittance</span><span class="ui-win__st is-done" data-st>Delivered</span><span class="ui-win__age">9m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">IM</span><span class="ui-win__who">Imaging</span><span class="ui-win__sub">ORM^O01 · order</span><span class="ui-win__st is-done" data-st>Delivered</span><span class="ui-win__age">12m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="4">EL</span><span class="ui-win__who">Eligibility</span><span class="ui-win__sub">270 · 18 checks</span><span class="ui-win__st is-done" data-st>Delivered</span><span class="ui-win__age">15m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="2">AD</span><span class="ui-win__who">Admissions</span><span class="ui-win__sub">ADT^A08 · update</span><span class="ui-win__st is-done" data-st>Delivered</span><span class="ui-win__age">18m</span></li>
                  <li class="ui-win__row" data-row><span class="ui-avatar" data-tone="5">CH</span><span class="ui-win__who">Charges</span><span class="ui-win__sub">DFT^P03 · 6 charges</span><span class="ui-win__st is-done" data-st>Delivered</span><span class="ui-win__age">21m</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="app__pane app__pane--open" data-ui-loop aria-hidden="true">
          <div class="ui ui-panel ui-pipe" data-ui="pipeline-board">
            <div class="ui-pipe__head">
              <svg class="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.5"/><circle cx="4.5" cy="12.5" r="1.5"/><circle cx="11.5" cy="5" r="1.5"/><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6"/></svg>
              <span class="ui-pipe__repo">Northside lab</span><i class="ui-pipe__slash">/</i><code class="ui-pipe__ref">ORU^R01</code>
              <span class="ui-pipe__run">88213</span>
              <span class="ui-spacer"></span>
              <span class="ui-pipe__total"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5"/><path d="M8 5.5v3l2 1.25M6.5 1.75h3"/></svg><span data-pipe-total>0:04</span></span>
              <span class="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip" data-pipe-chip data-done="Delivered">Running</span>
            </div>
            <div class="ui-pipe__commit">
              <span class="ui-avatar" data-tone="1">LB</span>
              <span class="ui-pipe__msg">Complete blood count result</span>
              <code class="ui-pipe__sha">HL7 2.5.1</code>
              <span class="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn" data-pipe-btn data-done="Replay">Hold</span>
            </div>
            <ol class="ui-pipe__steps">
              <li class="ui-pipe__step is-done" data-step="intake"><span class="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-pipe__name"><span class="ui-pipe__nm">Intake</span></span><code class="ui-pipe__cmd">MLLP over mTLS</code><span class="ui-pipe__time" data-time>0:01</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step is-done" data-step="validate"><span class="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-pipe__name"><span class="ui-pipe__nm">Validate</span></span><code class="ui-pipe__cmd">MSH-3, MSH-4, MSH-9</code><span class="ui-pipe__time" data-time>0:01</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step is-run" data-step="transform" style="--k:0.6"><span class="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-pipe__name"><span class="ui-pipe__nm">Transform</span></span><code class="ui-pipe__cmd">to canonical JSON</code><span class="ui-pipe__time" data-time="0:02">0:01</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step" data-step="fhir"><span class="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-pipe__name"><span class="ui-pipe__nm">FHIR check</span></span><code class="ui-pipe__cmd">R4 Observation</code><span class="ui-pipe__time" data-time="0:01">Queued</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step" data-step="deliver"><span class="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-pipe__name"><span class="ui-pipe__nm">Deliver</span></span><code class="ui-pipe__cmd">Azure Service Bus</code><span class="ui-pipe__time" data-time="0:01">Queued</span><span class="ui-pipe__bar"><i></i></span></li>
            </ol>
            <div class="ui-pipe__log" aria-hidden="true">
              <span class="ui-pipe__line" data-step="intake"><b>&gt;</b>MLLP frame from LAB-01, 1 message</span>
              <span class="ui-pipe__line" data-step="intake">mTLS identity matched, sender on allowlist</span>
              <span class="ui-pipe__line" data-step="intake">written to local outbox</span>
              <span class="ui-pipe__line" data-step="validate"><b>&gt;</b>MSH-3 LAB-01, MSH-4 NORTHSIDE</span>
              <span class="ui-pipe__line" data-step="validate">MSH-9 ORU^R01, version 2.5.1</span>
              <span class="ui-pipe__line" data-step="validate">4 segments, 0 errors</span>
              <span class="ui-pipe__line is-on" data-step="transform"><b>&gt;</b>parse PID, OBR, OBX</span>
              <span class="ui-pipe__line is-on" data-step="transform">map OBX-3 WBC to canonical code</span>
              <span class="ui-pipe__line is-on" data-step="transform">canonical JSON written, 1.8 kB</span>
              <span class="ui-pipe__line" data-step="fhir"><b>&gt;</b>build Observation and Patient</span>
              <span class="ui-pipe__line" data-step="fhir">validate against R4 profile</span>
              <span class="ui-pipe__line" data-step="fhir">2 resources, 0 issues</span>
              <span class="ui-pipe__line" data-step="deliver"><b>&gt;</b>send to Azure Service Bus</span>
              <span class="ui-pipe__line" data-step="deliver">accepted by topic results-in</span>
              <span class="ui-pipe__line" data-step="deliver">evidence record closed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="products" aria-labelledby="products-h" style="--hm: 2">
    <div class="wrap">
        <div class="section-head">
          <h2 id="products-h">Five Auralane products, starting at the Gateway</h2>
        </div>
        <div class="grid">
          <article class="card card--row span-8 m-nolift">
            <h3>Gateway receives data at the source</h3>
            <p>A Windows service inside the hospital or vendor network takes HL7 v2, X12 EDI, SFTP files and API calls.</p>
            <div class="panel panel--flush">
              <div class="stage" role="img" aria-label="Sample HL7 v2.5.1 ORU^R01 lab result message checked by Auralane Gateway"><div class="at-rise fit" style="--fit-max:640px;--ay:28px;--ay-sm:16px" data-ui-loop aria-hidden="true">
                <div class="ui ui-panel ui-code" data-ui="code">
                  <div class="ui-code__tabs">
                    <span class="ui-code__tab is-on"><i class="ui-code__lang">HL7</i>result-88213.hl7</span>
                    <span class="ui-code__tab"><i class="ui-code__lang">JS</i>observation.json</span>
                    <span class="ui-spacer"></span>
                    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>3 checks</span>
                  </div>
                  <pre class="ui-code__pre"><code><span class="ui-code__ln is-mark" data-n="1"><span class="k">MSH</span>|^~\\&amp;|<span class="f">LAB-01</span>|<span class="f">NORTHSIDE</span>|AXG|TGX||<span class="f">ORU^R01</span>|<span class="n">88213</span>|P|<span class="n">2.5.1</span></span>
<span class="ui-code__ln" data-n="2" data-note="Patient matched by MRN."><span class="k">PID</span>|<span class="n">1</span>||<span class="n">48213</span>^^^MRN||TEST^PATIENT</span>
<span class="ui-code__ln" data-n="3"><span class="k">OBR</span>|<span class="n">1</span>||L-7741|CBC^Complete blood count</span>
<span class="ui-code__ln" data-n="4" data-note="Result mapped to a FHIR Observation."><span class="k">OBX</span>|<span class="n">1</span>|NM|WBC||<span class="n">6.1</span>|10*3/uL|<span class="n">4.0-11.0</span>|N</span>
<span class="ui-code__ln" data-n="5"><span class="k">OBX</span>|<span class="n">2</span>|NM|HGB||<span class="n">13.8</span>|g/dL|<span class="n">12.0-16.0</span>|N</span>
<span class="ui-code__ln" data-n="6"><span class="k">OBX</span>|<span class="n">3</span>|NM|PLT||<span class="n">241</span>|10*3/uL|<span class="n">150-400</span>|N</span>
<span class="ui-code__ln" data-n="7"><span class="c">end of message, 6 segments</span></span></code></pre>
                  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Sender, facility and message type checked.</span></div>
                </div>
              </div></div>
            </div>
          </article>
          <article class="card card--row span-4 m-nolift">
            <h3>Integration &amp; Exchange maps it</h3>
            <p>Parses, normalizes and routes across HL7, canonical JSON and FHIR R4.</p>
            <div class="panel panel--flush">
              <div class="stage" role="img" aria-label="Five-step mapping checklist for an ADT^A01 message from HL7 v2.5.1 to FHIR R4 Patient"><div class="at-rise fit" style="--fit-max:340px;--ay:40px;--ay-sm:16px" aria-hidden="true">
                <div class="ui ui-panel ui-checks" data-ui="checklist">
                  <div class="ui-checks__head">
                    <div class="ui-title">ADT^A01 from Admissions</div>
                    <span class="ui-spacer"></span>
                    <div class="ui-meta" data-checks-count>3 of 5</div>
                  </div>
                  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.6"></i></div>
                  <ul class="ui-checks__list">
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Parsed HL7 v2.5.1</span></li>
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Normalized to canonical JSON</span></li>
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Mapped to FHIR R4 Patient</span></li>
                    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Validated against the profile</span></li>
                    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Routed to the partner API</span></li>
                  </ul>
                </div>
              </div></div>
            </div>
          </article>
        </div>
    </div>
  </section>

  <section class="section" id="operations" aria-labelledby="operations-h" style="--hm: 2">
    <div class="wrap">
      <div class="section-head">
        <h2 id="operations-h">Operations, revenue and AI products on the same messages</h2>
      </div>
      <div class="grid">
        <article class="card card--row span-4 m-nolift">
          <h3>Operations &amp; Monitoring retries</h3>
          <p>Message tracking, exception handling and retries in one queue.</p>
          <div class="panel panel--flush">
            <div class="stage stage--fade-b" role="img" aria-label="Operations queue alerts showing 14 held messages, retry delivery, and 1,204 delivered messages"><div class="at-rise fit" style="--fit-max:380px;--ax:32px;--ay:calc(100% - 180px);--ay-sm:calc(100% - 180px)" aria-hidden="true">
              <div class="ui ui-notify" data-ui="notify">
                <ul class="ui-notify__list" data-notify-list>
                  <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">14 messages held<time>now</time></span><span class="ui-note__body">LAB-02 · MSH-9 is empty</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Open</span></li>
                  <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Retry delivered<time>4m</time></span><span class="ui-note__body">ADT^A08 to Azure Service Bus</span></span></li>
                  <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">1,204 messages delivered<time>12m</time></span><span class="ui-note__body">Today, evidence kept for each</span></span></li>
                </ul>
              </div>
            </div></div>
          </div>
        </article>
        <article class="card card--row span-4 m-nolift">
          <h3>Revenue Intelligence checks claims</h3>
          <p>Eligibility, claim quality, denials and payment integrity by payer.</p>
          <div class="panel panel--flush">
            <div class="stage stage--fade-br" role="img" aria-label="Bar chart showing 94 percent first-pass acceptance rate on 837 claims over 14 days, up 3 points"><div class="at-corner to-edge" style="--ax:24px;--ay:40px" aria-hidden="true">
              <div class="ui ui-panel ui-stat" data-ui="stat" data-ui-opts='{"fill":true}' data-from="91" data-to="94" data-suffix="%">
                <div class="ui-stat__head">
                  <div class="ui-stat__top">
                    <span class="ui-stat__label">837 claims accepted first pass</span>
                    <span class="ui-stat__range">Last 14 days<svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5"/></svg></span>
                  </div>
                  <div class="ui-stat__line">
                    <span class="ui-stat__num" data-stat-num>94%</span>
                    <span class="ui-chip ui-chip--plain ui-stat__delta"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>3 pts</span>
                    <span class="ui-stat__sub">vs. the 14 days before</span>
                  </div>
                </div>
                <div class="ui-stat__chart">
                  <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                    <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
                    <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
                    <g class="ui-stat__bars"><rect rx="3" x="0.00" y="49.04" width="21.14" height="70.96"/><rect rx="3" x="29.14" y="40.86" width="21.14" height="79.14"/><rect rx="3" x="58.29" y="44.95" width="21.14" height="75.05"/><rect rx="3" x="87.43" y="36.76" width="21.14" height="83.24"/><rect rx="3" x="116.57" y="42.22" width="21.14" height="77.78"/><rect rx="3" x="145.71" y="34.04" width="21.14" height="85.96"/><rect rx="3" x="174.86" y="38.13" width="21.14" height="81.87"/><rect rx="3" x="204.00" y="29.94" width="21.14" height="90.06"/><rect rx="3" x="233.14" y="35.40" width="21.14" height="84.60"/><rect rx="3" x="262.29" y="25.85" width="21.14" height="94.15"/><rect rx="3" x="291.43" y="31.31" width="21.14" height="88.69"/><rect rx="3" x="320.57" y="23.12" width="21.14" height="96.88"/><rect rx="3" x="349.71" y="27.21" width="21.14" height="92.79"/><rect rx="3" x="378.86" y="16.30" width="21.14" height="103.70"/></g>
                  </svg>
                  <div class="ui-stat__axis" aria-hidden="true"><span>Nov 21</span><span>Nov 28</span><span>Today</span></div>
                </div>
              </div>
            </div></div>
          </div>
        </article>
        <article class="card card--row span-4 m-nolift">
          <h3>Auralane AI asks before it acts</h3>
          <p>It investigates exceptions and revenue leakage. Write actions need an approval.</p>
          <div class="panel panel--flush">
            <div class="stage stage--fade-b" role="img" aria-label="Auralane AI permission policy: exception investigation, revenue leakage flagging, and approved retries enabled; routing rule changes always require a person"><div class="at-right to-edge" style="--ax:32px;--ay:56px" aria-hidden="true">
              <div class="ui ui-panel ui-toggles" data-ui="toggles">
                <div class="ui-head">
                  <svg class="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z"/><path d="m5.8 8 1.6 1.6 3-3.2"/></svg>
                  <div class="ui-title">What Auralane AI may do</div>
                  <span class="ui-spacer"></span>
                  <div class="ui-meta" data-tg-count>3 of 4 on</div>
                </div>
                <ul class="ui-toggles__list">
                  <li class="ui-tg">
                    <span class="ui-tg__text"><span class="ui-tg__label">Investigate exceptions</span><span class="ui-tg__sub">Reads messages and evidence</span></span>
                    <span class="ui-switch is-on"><i></i></span>
                  </li>
                  <li class="ui-tg">
                    <span class="ui-tg__text"><span class="ui-tg__label">Flag revenue leakage</span><span class="ui-tg__sub">Denied and underpaid claims</span></span>
                    <span class="ui-switch is-on"><i></i></span>
                  </li>
                  <li class="ui-tg">
                    <span class="ui-tg__text"><span class="ui-tg__label">Retry held messages</span><span class="ui-tg__sub">After an approval, with a receipt</span></span>
                    <span class="ui-switch is-on"><i></i></span>
                  </li>
                  <li class="ui-tg">
                    <span class="ui-tg__text"><span class="ui-tg__label">Change routing rules</span><span class="ui-tg__sub">Always hands over to a person</span></span>
                    <span class="ui-switch"><i></i></span>
                  </li>
                </ul>
              </div>
            </div></div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section statement" id="statement" data-moment="word-highlight" aria-label="Engineering tests">
    <div class="wrap">
      <p class="t-label">Engineering tests</p>
      <p class="mo-wh__text">In controlled engineering tests, Auralane processed more than <strong>10,000</strong> synthetic healthcare messages through intake, delivery, transformation, FHIR validation, routing and recovery. Production readiness is confirmed in each customer deployment.</p>
    </div>
  </section>

  <section class="section" id="flow" aria-labelledby="flow-h" style="--hm: 2">
    <div class="wrap">
      <div class="section-head">
        <h2 id="flow-h">Gateway runs inside your network</h2>
      </div>
      <div class="grid grid--top fill">
        <div class="span-5">
          <ul class="rows">
            <li><span class="rows__name">Known senders only</span><p>mTLS source identity and IP allowlists decide who may send.</p></li>
            <li><span class="rows__name">Checked on arrival</span><p>MSH-3, MSH-4 and MSH-9 are validated before a message moves on.</p></li>
            <li><span class="rows__name">Held through outages</span><p>A local durable outbox retries until Azure accepts the message.</p></li>
            <li><span class="rows__name">Your cloud or ours</span><p>Deliver to Azure Service Bus, Azure Blob Storage or both.</p></li>
          </ul>
        </div>
        <div class="frame frame--lit frame--fill span-6 start-7">
          <div class="dg" data-dg-still data-diagram='{"layout":"bowtie","alt":"HL7 v2 messages, X12 EDI files, SFTP drops and API calls enter the Auralane Gateway and leave for Azure Service Bus and Azure Blob Storage.","sources":[{"label":"HL7 v2","icon":"ui:activity","sub":"MLLP"},{"label":"X12 EDI","icon":"ui:file-text","sub":"837, 835, 270"},{"label":"SFTP","icon":"ui:folder-up","sub":"Files"},{"label":"REST API","icon":"ui:braces","sub":"Intake"}],"core":{"label":"Gateway","icon":"windows"},"targets":[{"label":"Service Bus","icon":"azure","sub":"Messages"},{"label":"Blob Storage","icon":"azure","sub":"Files"}]}'></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="faq" aria-labelledby="faq-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-4">
          <h2 id="faq-h">Questions</h2>
          <p class="t-lead">What healthcare and retail teams ask before a first call.</p>
        </div>
        <div class="faq span-6 start-7">
          <div class="faq__item"><h3>Where does the Gateway run?</h3><p>As a Windows service in the hospital's or the vendor's own network. The hospital or the health tech vendor can manage it.</p></div>
          <div class="faq__item"><h3>Which formats does Auralane read?</h3><p>HL7 v2 over MLLP and in bulk files, X12 EDI 837, 835 and 270/271, SFTP files, custom data and REST APIs.</p></div>
          <div class="faq__item"><h3>Where is the data delivered?</h3><p>To Azure Service Bus, Azure Blob Storage or both, in Auralane's cloud or in yours.</p></div>
          <div class="faq__item"><h3>What does it cost?</h3><p>Price on request. It depends on the products and the deployment you choose.</p></div>
          <div class="faq__item"><h3>Do you work on Manhattan and Blue Yonder together?</h3><p>Yes. AURALANE implements either platform and integrates one with the other.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section ground-inverse" id="services" style="--hm: 2" data-moment="iris-opens" data-moment-opts='{"from": "base"}' aria-labelledby="services-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="services-h">Manhattan Active and Blue Yonder implementation services</h2>
        <p>AURALANE implements and integrates both platforms for retailers and supply chain teams.</p>
      </div>
      <div class="grid grid--top fill">
        <ul class="rows span-5">
          <li><span class="rows__name">Warehouse management</span><p>Manhattan ActiveWarehouse and Blue Yonder Warehouse Management.</p></li>
          <li><span class="rows__name">Order management</span><p>Manhattan ActiveOrder and Blue Yonder Order Management.</p></li>
          <li><span class="rows__name">Stores and point of sale</span><p>Manhattan ActiveStore for checkout, pickup and ship-from-store.</p></li>
          <li><span class="rows__name">Transportation</span><p>Manhattan ActiveTransportation and Blue Yonder Transportation Management.</p></li>
          <li><span class="rows__name">Planning</span><p>Manhattan ActivePlanning and Blue Yonder Retail Planning.</p></li>
        </ul>
        <div class="frame frame--photo frame--fill span-6 start-7">
          <img class="frame__img" src="/assets/img/photo-f25407621-960.webp" srcset="/assets/img/photo-f25407621-500.webp 500w, /assets/img/photo-f25407621-960.webp 960w" sizes="(max-width: 1023px) 100vw, 50vw" width="960" height="649" alt="A high-bay warehouse aisle with pallet racking and a reach truck" loading="lazy" decoding="async" style="object-position: 70% 50%">
        </div>
      </div>
    </div>
  </section>`, scripts: detailFullScripts},
  {path: "/leadership", title: `Srinivasan Cota | Leadership | AURALANE`, description: `Srinivasan Cota leads merchandising, stores and supply chain technology programs on Manhattan and Blue Yonder platforms, from Goodlettsville, Tennessee.`, styles: leadershipStyles, content: `<section class="hero hero--statement bg-horizon" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div>
        <h1 id="hero-h">Srinivasan Cota, retail and supply chain IT executive</h1>
        <p class="hero__lead">He leads large technology programs in merchandising, stores and supply chain, with cloud and AI, from Goodlettsville, Tennessee.</p>
        <div class="btn-row"><a class="btn btn--primary" href="/contact">Book a demo</a><a class="link" href="https://www.linkedin.com/in/cotas" rel="noopener">See the LinkedIn profile</a></div>
      </div>
    </div></div>
  </section>

  <section class="section" id="expertise" aria-labelledby="expertise-h" style="--hm: 2">
    <div class="wrap">
      <div class="section-head">
        <h2 id="expertise-h">Four areas of retail and supply chain expertise</h2>
      </div>
      <div class="grid grid--top fill">
        <ul class="rows span-5">
          <li><span class="rows__name">Merchandising and unified commerce</span><p>Omnichannel programs for revenue, inventory and fulfillment.</p></li>
          <li><span class="rows__name">Supply chain execution and planning</span><p>WMS, TMS, distribution and demand planning, with 20 to 30% faster fulfillment.</p></li>
          <li><span class="rows__name">Stores</span><p>Legacy hardware and point of sale replaced, with checkout more than 20% faster.</p></li>
          <li><span class="rows__name">Cloud and AI</span><p>Cloud migration, data analytics and AI for IT modernization.</p></li>
        </ul>
        <div class="frame frame--lit frame--fill span-6 start-7">
          <div class="dg" data-dg-still data-diagram='{"layout":"hub","alt":"The platforms Srinivasan Cota has delivered: Manhattan WMOS, Manhattan Active Omni, Blue Yonder, RedPrairie, Infor WMS, Korber, Blue Martini and SmartStream.","center":{"label":"Platforms","icon":"ui:boxes"},"spokes":[{"label":"Manhattan WMOS","icon":"ui:warehouse","sub":"WMS"},{"label":"Active Omni","icon":"ui:shopping-cart","sub":"OMS"},{"label":"Blue Yonder","icon":"ui:truck","sub":"WMS, commerce"},{"label":"RedPrairie","icon":"ui:package","sub":"WMS"},{"label":"Infor WMS","icon":"ui:package-check","sub":"WMS"},{"label":"Korber","icon":"ui:forklift","sub":"WMS"},{"label":"Blue Martini","icon":"ui:store","sub":"E-commerce"},{"label":"SmartStream","icon":"ui:landmark","sub":"ERP"}]}'></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section statement" id="lead" data-moment="word-highlight" aria-label="Leadership">
    <div class="wrap">
      <p class="t-label">Leadership, in his words</p>
      <p class="mo-wh__text">I build and lead cross-functional teams that execute with precision. Whether leading a complex transformation or fixing an operational problem, I align people around <strong>a shared vision</strong>.</p>
    </div>
  </section>

  <section class="section" id="recognition" aria-labelledby="recognition-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-4">
          <h2 id="recognition-h">Five awards for innovation and retail</h2>
          <p class="t-lead">Recognition listed on his profile, with two recent certificates.</p>
          <p><a class="link" href="https://www.linkedin.com/in/cotas" rel="noopener">Read the full profile on LinkedIn</a></p>
        </div>
        <ul class="rows span-6 start-7">
          <li><span class="rows__name">Hall of Fame Award</span><p>Outstanding performance in innovation.</p></li>
          <li><span class="rows__name">Product Champion</span><p>Contributions in general retail.</p></li>
          <li><span class="rows__name">Going Extra Mile Award</span><p>Outstanding performance in innovation.</p></li>
          <li><span class="rows__name">Leadership and commitment</span><p>Starting and growing the Oracle forum.</p></li>
          <li><span class="rows__name">Hall of Fame</span><p>Outstanding performance.</p></li>
          <li><span class="rows__name">Certificates</span><p>Claude 101 and Claude Code 101.</p></li>
        </ul>
      </div>
    </div>
  </section>`, scripts: detailDiagramScripts},
  {path: "/credits", title: `Photograph Credits | AURALANE`, description: `The photographers, licenses and source pages of the photographs on the AURALANE website.`, styles: creditsStyles, content: `<section class="section" id="credits" aria-labelledby="credits-h">
    <div class="wrap credits-list">
      <p class="credits-back"><a class="link" href="/"><span aria-hidden="true">←</span> Back to AURALANE</a></p>
      <h1 id="credits-h">Photograph credits</h1>
      <ul>
        <li><a href="https://commons.wikimedia.org/wiki/File:Wollschl%C3%A4ger_Hochregal.jpg" rel="noopener">Wollschläger Gruppe</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" rel="noopener">CC BY-SA 3.0</a></li>
      </ul>
    </div>
  </section>`, scripts: detailCoreScripts},
];
