// Phase 2: Modernized multi-vertical pages (/retail, /supply-chain, /about, /solutions,
// /services, /products, /platform, /who-we-serve) built on the unified dark-first design system
// to match Healthcare's interactive UI depth while preserving all routes and #fragment IDs.
import {
  RetailArchitectureDiagram,
  SupplyChainArchitectureDiagram,
} from "./ai-engine-diagram";

export interface CoreVerticalPage {
  path: string;
  title: string;
  description: string;
  content: string;
}

const closingCta = (eyebrow: string, heading: string, accent: string, lede: string, secondaryHref: string, secondaryLabel: string) => `<section class="ax-section">
  <div class="ax-wrap">
    <div class="ax-closing-card">
      <span class="ax-label" style="color:#93c5fd">${eyebrow}</span>
      <h2 class="ax-h2 mt-3" style="color:#fff">${heading} <span style="color:#60a5fa">${accent}</span></h2>
      <p class="ax-lede mx-auto mt-4" style="color:#cbd5e1">${lede}</p>
      <div class="ax-btn-row justify-center mt-8">
        <a class="ax-btn ax-btn-light" href="/contact">Book a demo <span aria-hidden="true">→</span></a>
        <a class="ax-btn ax-btn-dark-ghost" href="${secondaryHref}">${secondaryLabel}</a>
      </div>
    </div>
  </div>
</section>`;

export const verticalPages: CoreVerticalPage[] = [
  {
    path: "/retail",
    title: "Retail | AURALANE",
    description: "We help retailers modernize store solutions, unify online and in-store orders, and govern inventory and product master data on Manhattan Active and Blue Yonder.",
    content: `<div id="retail">
<section class="ax-hero-split" id="top">
  <div class="ax-wrap v-hero-split">
    <div class="flex flex-col items-start gap-6">
      <a class="v-back-link" href="/#industries"><span aria-hidden="true">←</span> All industries</a>
      <span class="ax-hero-pill"><span class="h-2 w-2 rounded-full bg-[var(--green)]"></span>Omnichannel Retail · Manhattan Active · Blue Yonder</span>
      <h1 class="ax-h1">Modernize store solutions and omnichannel orders.<span class="mt-1.5 block text-[var(--accent)]">Powered by governed inventory &amp; MDM.</span></h1>
      <p class="ax-lede">Auralane helps retailers connect digital storefronts, point-of-sale checkout, real-time inventory availability, and demand planning so every online and in-store order fulfills reliably.</p>
      <div class="ax-btn-row pt-1">
        <a class="ax-btn ax-btn-primary" href="/contact">Book a Retail Briefing <span aria-hidden="true">→</span></a>
        <a class="ax-btn ax-btn-ghost" href="/services#manhattan">Manhattan Active Services</a>
      </div>
      <div class="v-trust-row">
        <span>Manhattan ActiveOrder &amp; ActiveStore</span>
        <span>Blue Yonder OMS &amp; Planning</span>
        <span>SKU, Store &amp; Pricing MDM</span>
      </div>
    </div>
    <div>${RetailArchitectureDiagram}</div>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Retail Capabilities</span>
      <h2 class="ax-h2">Built for store speed,<span class="g">inventory accuracy, and margin control.</span></h2>
      <p class="ax-lede">We replace fragmented legacy POS and order handoffs with cloud-native execution grounded in consistent product, location, and pricing master data.</p>
    </div>
    <div class="v-grid-2">
      <article class="ax-fcard">
        <span class="ax-label">01 · Order Management</span>
        <h3>Order routing &amp; enterprise ATP</h3>
        <p>Use real-time inventory availability, store capacity, and margin-aware sourcing rules to select the optimal store or distribution center for every online order.</p>
        <code class="v-code-tag">Manhattan ActiveOrder · Blue Yonder OMS</code>
      </article>
      <article class="ax-fcard">
        <span class="ax-label">02 · Store Operations</span>
        <h3>Modern checkout, BOPIS &amp; ship-from-store</h3>
        <p>Replace aging registers with modern store platforms giving associates real-time order, payment, pickup, return, and fulfillment visibility at the point of sale.</p>
        <code class="v-code-tag">Manhattan ActiveStore · Mobile POS</code>
      </article>
      <article class="ax-fcard">
        <span class="ax-label">03 · Merchandise &amp; Demand Planning</span>
        <h3>AI-assisted forecasting &amp; replenishment</h3>
        <p>Connect store and digital demand signals with allocation, assortment, and replenishment plans to cut stockouts and reduce excess markdowns.</p>
        <code class="v-code-tag">Blue Yonder Retail Planning · AI Analytics</code>
      </article>
      <article class="ax-fcard">
        <span class="ax-label">04 · Master Data &amp; Governance</span>
        <h3>Consistent product, store &amp; price records</h3>
        <p>Eliminate SKU mismatches between ERP, e-commerce, POS, and WMS with governed master data synchronization and automated quality checks.</p>
        <code class="v-code-tag">MDM · Data Governance · Cloud APIs</code>
      </article>
    </div>
  </div>
</section>

<section class="ax-section kv-tint">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Measured Impact</span>
      <h2 class="ax-h2">Proven retail execution<span class="g">across stores, digital, and planning.</span></h2>
    </div>
    <div class="v-grid-3">
      <div class="v-stat-card"><small>Store Modernization</small><b>20%+</b><p>Faster associate checkout after replacing legacy store hardware and POS workflows.</p></div>
      <div class="v-stat-card"><small>Fulfillment Velocity</small><b>20–30%</b><p>Faster order-to-ship turnaround across omnichannel store and DC networks.</p></div>
      <div class="v-stat-card"><small>Platform Interop</small><b>1 Backbone</b><p>Unified cloud integration across Manhattan Active, Blue Yonder, ERP, and analytics.</p></div>
    </div>
  </div>
</section>
${closingCta("Retail Architecture", "Modernizing store checkout", "or omnichannel fulfillment?", "Walk through your Manhattan Active, Blue Yonder, or custom digital commerce roadmap with our engineering leaders.", "/supply-chain", "Explore Supply Chain")}
</div>`,
  },
  {
    path: "/supply-chain",
    title: "Supply Chain | AURALANE",
    description: "We connect warehouse operations, transportation planning, carrier dispatch, and supply chain master data on Manhattan Active and Blue Yonder.",
    content: `<div id="supply-chain">
<section class="ax-hero-split" id="top">
  <div class="ax-wrap v-hero-split">
    <div class="flex flex-col items-start gap-6">
      <a class="v-back-link" href="/#industries"><span aria-hidden="true">←</span> All industries</a>
      <span class="ax-hero-pill"><span class="h-2 w-2 rounded-full bg-[var(--green)]"></span>Supply Chain Execution · WMS · TMS · Carrier Telemetry</span>
      <h1 class="ax-h1">Connect warehouses, loads, and carriers.<span class="mt-1.5 block text-[var(--accent)]">One synchronized fulfillment network.</span></h1>
      <p class="ax-lede">Auralane helps distribution and logistics teams orchestrate receiving, wave picking, load optimization, and carrier dispatch across Manhattan Active and Blue Yonder with governed master data.</p>
      <div class="ax-btn-row pt-1">
        <a class="ax-btn ax-btn-primary" href="/contact">Book a Supply Chain Briefing <span aria-hidden="true">→</span></a>
        <a class="ax-btn ax-btn-ghost" href="/services#blue-yonder">Blue Yonder &amp; Manhattan Services</a>
      </div>
      <div class="v-trust-row">
        <span>Manhattan ActiveWarehouse &amp; TMS</span>
        <span>Blue Yonder WMS &amp; TMS</span>
        <span>EDI 856 / 204 / 214 Visibility</span>
      </div>
    </div>
    <div>${SupplyChainArchitectureDiagram}</div>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">End-to-End Logistics Flow</span>
      <h2 class="ax-h2">Every dock-to-delivery handoff,<span class="g">engineered without blind spots.</span></h2>
    </div>
    <div class="v-grid-4">
      <article class="ax-fcard"><span class="v-step-num">01</span><h3>Inbound &amp; Putaway</h3><p>Coordinate ASN intake, yard scheduling, receiving verification, and slotting rules so inventory becomes allocatable immediately.</p><code class="v-code-tag">ASN · Receiving · Slotting</code></article>
      <article class="ax-fcard"><span class="v-step-num">02</span><h3>Warehouse Execution</h3><p>Streamline wave planning, directed picking, packing, and automation interfaces across high-volume distribution centers.</p><code class="v-code-tag">ActiveWarehouse · BY WMS</code></article>
      <article class="ax-fcard"><span class="v-step-num">03</span><h3>Transportation Planning</h3><p>Consolidate shipments into optimal loads, tender carriers, and plan routes around capacity, cost, and delivery windows.</p><code class="v-code-tag">ActiveTransportation · BY TMS</code></article>
      <article class="ax-fcard"><span class="v-step-num">04</span><h3>Dispatch &amp; Analytics</h3><p>Synchronize warehouse shipping confirmations with TMS pickup events, carrier milestones, and AI delay exception alerts.</p><code class="v-code-tag">EDI · Telemetry · AI Insights</code></article>
    </div>
  </div>
</section>

<section class="ax-section kv-tint">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Platform Interoperability</span>
      <h2 class="ax-h2">Manhattan Active &amp; Blue Yonder,<span class="g">integrated cleanly with your ERP &amp; cloud.</span></h2>
      <p class="ax-lede">Whether upgrading legacy WMS/TMS or running mixed Manhattan and Blue Yonder landscapes across acquired distribution networks, we connect them on governed item, location, and carrier master data.</p>
    </div>
    <div class="v-grid-2">
      <article class="ax-fcard">
        <span class="ax-label">Manhattan Active Stack</span>
        <h3>ActiveWarehouse &amp; ActiveTransportation</h3>
        <p>Cloud-native WMS/TMS configuration, yard workflows, MHE integration, and continuous version-less cloud upgrades with zero operational disruption.</p>
        <a class="ax-arrow mt-auto" href="/services#manhattan">Explore Manhattan Services</a>
      </article>
      <article class="ax-fcard">
        <span class="ax-label">Blue Yonder Stack</span>
        <h3>Warehouse &amp; Transportation Management</h3>
        <p>End-to-end Blue Yonder WMS/TMS implementation, cross-platform integration with Manhattan Active, and cloud analytics pipelines.</p>
        <a class="ax-arrow mt-auto" href="/services#blue-yonder">Explore Blue Yonder Services</a>
      </article>
    </div>
  </div>
</section>
${closingCta("Supply Chain Engineering", "Ready to connect your", "warehouse and transportation stack?", "Schedule a working session on WMS/TMS modernization, cross-platform integration, or supply chain MDM.", "/healthcare", "Explore Healthcare")}
</div>`,
  },
  {
    path: "/about",
    title: "About Us | AURALANE",
    description: "At Auralane Solutions, we specialize in technology for Healthcare, Retail and Supply Chain—combining MDM, data governance, cloud engineering, and AI-driven analytics.",
    content: `<div id="about-us">
<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">About Auralane Solutions</span>
    <h1 class="ax-h1 mt-4 max-w-[26ch]">Built around the operational handoffs<span class="mt-1.5 block text-[var(--accent)]">that keep enterprises moving.</span></h1>
    <p class="ax-lede mt-5">We specialize in technology for Healthcare, Retail, and Supply Chain—building digital platforms, modernizing store and logistics systems, and grounding every workflow in master data management, data governance, cloud, and AI-driven analytics.</p>
    <div class="ax-btn-row mt-8">
      <a class="ax-btn ax-btn-primary" href="/contact">Book a demo <span aria-hidden="true">→</span></a>
      <a class="ax-btn ax-btn-ghost" href="/leadership">Meet Leadership</a>
    </div>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Three Core Practices</span>
      <h2 class="ax-h2">One engineering standard<span class="g">across software, implementation, and leadership.</span></h2>
    </div>
    <div class="v-grid-3">
      <section id="software" class="ax-fcard">
        <span class="ax-label">01 · Product Engineering</span>
        <h2>Software development</h2>
        <p>We develop Auralane software to help healthcare teams exchange HL7 v2, FHIR R4, and X12 clinical and financial data, monitor every hop, and resolve delivery failures with evidence.</p>
        <a class="ax-arrow mt-auto" href="/healthcare">Explore Auralane Healthcare</a>
      </section>
      <section id="implementation" class="ax-fcard">
        <span class="ax-label">02 · Enterprise Modernization</span>
        <h2>Platform implementation</h2>
        <p>We help retail and logistics teams configure and integrate Manhattan Active and Blue Yonder around how their stores, warehouses, and carriers actually operate.</p>
        <a class="ax-arrow mt-auto" href="/services">View services</a>
      </section>
      <section id="leadership" class="ax-fcard">
        <span class="ax-label">03 · Executive Delivery</span>
        <h2>Leadership</h2>
        <p>Srinivasan Cota leads technology programs across merchandising, stores, and supply chain, pairing deep operational experience with cloud migration, MDM, and AI analytics.</p>
        <a class="ax-arrow mt-auto" href="/leadership">Read leadership profile</a>
      </section>
    </div>
  </div>
</section>

<section class="ax-section kv-tint">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Engineering Principles</span>
      <h2 class="ax-h2">How we replace legacy workflows<span class="g">for measurable impact.</span></h2>
    </div>
    <div class="v-grid-4">
      <article class="ax-fcard"><span class="v-step-num">01</span><h3>Master Data First</h3><p>Consistent, governed golden records across patients, SKUs, stores, facilities, and carriers eliminate downstream rework.</p></article>
      <article class="ax-fcard"><span class="v-step-num">02</span><h3>Zero-Loss Durability</h3><p>Durable local queues, explicit validation, and inspectable audit trails ensure critical events never silently vanish.</p></article>
      <article class="ax-fcard"><span class="v-step-num">03</span><h3>Governed AI</h3><p>Evidence-grounded analytics and operational AI that accelerate triage while keeping sensitive write actions human-approved.</p></article>
      <article class="ax-fcard"><span class="v-step-num">04</span><h3>Cost-Effective Scale</h3><p>Cloud-native architectures designed for predictable operations, clean integrations, and rapid time-to-value.</p></article>
    </div>
  </div>
</section>
${closingCta("Partner With Auralane", "Replacing legacy workflows?", "Let's design the path forward.", "Connect with our engineering team to review your Healthcare, Retail, or Supply Chain modernization priorities.", "/solutions", "Explore Solutions")}
</div>`,
  },
  {
    path: "/solutions",
    title: "Solutions | AURALANE",
    description: "Explore Auralane solutions across Healthcare interoperability, Revenue Intelligence, Omnichannel Retail, Warehouse & Transportation, and Retail Planning.",
    content: `<div id="solutions">
<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">Multi-Vertical Solutions</span>
    <h1 class="ax-h1 mt-4 max-w-[26ch]">Solutions by business need<span class="mt-1.5 block text-[var(--accent)]">across Healthcare, Retail &amp; Supply Chain.</span></h1>
    <p class="ax-lede mt-5">From governed clinical exchange and X12 revenue analytics to omnichannel store modernization and warehouse-to-carrier execution, every solution runs on trusted master data.</p>
    <div class="v-jump-pills mt-7">
      <a href="#health-data">Healthcare Data Exchange</a>
      <a href="#claims">Claims &amp; Payments</a>
      <a href="#commerce">Omnichannel Retail</a>
      <a href="#logistics">Warehouse &amp; Transportation</a>
      <a href="#planning">Retail Planning</a>
    </div>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Healthcare Solutions</span>
      <h2 class="ax-h2">Governed clinical exchange<span class="g">&amp; revenue cycle intelligence.</span></h2>
    </div>
    <div class="v-grid-2">
      <section id="health-data" class="ax-fcard">
        <span class="ax-label">Clinical Interoperability</span>
        <h2>Healthcare data exchange</h2>
        <p>Move lab results, ADT admissions, orders, and FHIR resources from hospital interfaces to downstream applications. Auralane validates senders, normalizes HL7/FHIR, and tracks every delivery.</p>
        <code class="v-code-tag">HL7 v2 · MLLP · FHIR R4 · SFTP</code>
        <a class="ax-arrow mt-auto" href="/healthcare/solutions">Explore Healthcare Solutions</a>
      </section>
      <section id="claims" class="ax-fcard">
        <span class="ax-label">Revenue Operations</span>
        <h2>Claims and payments</h2>
        <p>Automate eligibility checks, inspect claim quality prior to submission, and surface payer denials and remittance variances using X12 270/271, 837, and 835 feeds.</p>
        <code class="v-code-tag">X12 837 · 835 · 270/271 · RCM AI</code>
        <a class="ax-arrow mt-auto" href="/healthcare/products/revenue-intelligence">Auralane Revenue Intelligence</a>
      </section>
    </div>
  </div>
</section>

<section class="ax-section kv-tint">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Retail &amp; Supply Chain Solutions</span>
      <h2 class="ax-h2">Unified commerce, warehouse execution,<span class="g">and demand planning.</span></h2>
    </div>
    <div class="v-grid-3">
      <section id="commerce" class="ax-fcard">
        <span class="ax-label">Retail Execution</span>
        <h2>Omnichannel retail</h2>
        <p>Connect online orders with real-time store inventory, pickup, returns, and ship-from-store workflows so store teams fulfill every customer promise accurately.</p>
        <code class="v-code-tag">ActiveOrder · ActiveStore</code>
        <a class="ax-arrow mt-auto" href="/services#manhattan">Manhattan Active Services</a>
      </section>
      <section id="logistics" class="ax-fcard">
        <span class="ax-label">Logistics Execution</span>
        <h2>Warehouse and transportation</h2>
        <p>Coordinate receiving, picking, packing, load building, and carrier handoffs so warehouse and transportation teams execute on one shared shipment record.</p>
        <code class="v-code-tag">ActiveWarehouse · Blue Yonder WMS/TMS</code>
        <a class="ax-arrow mt-auto" href="/services#blue-yonder">Blue Yonder Services</a>
      </section>
      <section id="planning" class="ax-fcard">
        <span class="ax-label">Forecasting &amp; Replenishment</span>
        <h2>Retail planning</h2>
        <p>Connect AI-driven demand forecasts with store and DC replenishment plans backed by clean SKU, location, and seasonal master data.</p>
        <code class="v-code-tag">Blue Yonder Planning · MDM</code>
        <a class="ax-arrow mt-auto" href="/who-we-serve#retailers">See Who Uses It</a>
      </section>
    </div>
  </div>
</section>
${closingCta("Solution Architecture", "Need a blueprint tailored", "to your systems and vertical?", "Share your source platforms and operational targets for a focused engineering review.", "/services", "Explore Services")}
</div>`,
  },
  {
    path: "/services",
    title: "Services | AURALANE",
    description: "Implementation, systems integration, cloud delivery, and MDM services across Healthcare interfaces, Azure, Manhattan Active, and Blue Yonder.",
    content: `<div id="our-services">
<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">Implementation &amp; Integration Services</span>
    <h1 class="ax-h1 mt-4 max-w-[26ch]">Engineering services built for<span class="mt-1.5 block text-[var(--accent)]">mission-critical enterprise systems.</span></h1>
    <p class="ax-lede mt-5">Choose a service aligned to your platform landscape—from hospital MLLP and Azure cloud integration to full-lifecycle Manhattan Active and Blue Yonder modernization.</p>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="v-grid-2">
      <section id="interfaces" class="ax-fcard">
        <span class="ax-label">01 · Healthcare Integration</span>
        <h2>Healthcare interface integration</h2>
        <p>Connect hospital, clinic, lab, and vendor systems using HL7 v2 over MLLP, X12 EDI, FHIR R4, and SFTP. Map fields cleanly and verify end-to-end delivery with synthetic test feeds.</p>
        <code class="v-code-tag">HL7 v2 · MLLP · FHIR R4 · X12 EDI</code>
        <a class="ax-arrow mt-auto" href="/healthcare">Auralane Healthcare</a>
      </section>
      <section id="azure" class="ax-fcard">
        <span class="ax-label">02 · Cloud &amp; Data Architecture</span>
        <h2>Azure integration</h2>
        <p>Configure governed gateway delivery to Azure Service Bus, Blob Storage, or both—with mTLS sender allowlists, MDM pipelines, and outage-resilient retry testing.</p>
        <code class="v-code-tag">Azure Service Bus · Blob · mTLS · MDM</code>
        <a class="ax-arrow mt-auto" href="/healthcare/platform">Explore Healthcare Platform</a>
      </section>
      <section id="manhattan" class="ax-fcard">
        <span class="ax-label">03 · Retail &amp; Distribution</span>
        <h2>Manhattan Active implementation</h2>
        <p>Configure and deploy Manhattan ActiveOrder, ActiveStore, ActiveWarehouse, and ActiveTransportation workflows including BOPIS, ship-from-store, and wave execution.</p>
        <code class="v-code-tag">ActiveOrder · ActiveStore · ActiveWMS</code>
        <a class="ax-arrow mt-auto" href="/solutions#commerce">Retail Solutions</a>
      </section>
      <section id="blue-yonder" class="ax-fcard">
        <span class="ax-label">04 · Planning &amp; Logistics</span>
        <h2>Blue Yonder implementation</h2>
        <p>Implement Blue Yonder Retail Planning, Order Management, WMS, and TMS—and seamlessly integrate Blue Yonder alongside existing Manhattan Active and ERP platforms.</p>
        <code class="v-code-tag">Blue Yonder Planning · WMS · TMS</code>
        <a class="ax-arrow mt-auto" href="/solutions#logistics">Supply Chain Solutions</a>
      </section>
    </div>
  </div>
</section>

<section class="ax-section kv-tint">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Delivery Model</span>
      <h2 class="ax-h2">Predictable execution,<span class="g">from discovery to production.</span></h2>
    </div>
    <div class="v-grid-3">
      <article class="ax-fcard"><span class="v-step-num">01</span><h3>Discovery &amp; MDM Audit</h3><p>Map source systems, data contracts, master data gaps, security posture, and target KPIs before writing configuration or code.</p></article>
      <article class="ax-fcard"><span class="v-step-num">02</span><h3>Synthetic Pilot Validation</h3><p>Validate live message flows, store/warehouse scenarios, failover queues, and governance controls against realistic volumes.</p></article>
      <article class="ax-fcard"><span class="v-step-num">03</span><h3>Production Rollout &amp; Handoff</h3><p>Deploy with operational dashboards, runbooks, exception alerting, and clear team ownership for long-term cost efficiency.</p></article>
    </div>
  </div>
</section>
${closingCta("Start A Conversation", "Scoping an integration", "or platform rollout?", "Tell us which systems you run today and we will outline a practical engineering plan.", "/contact", "Book a demo")}
</div>`,
  },
  {
    path: "/products",
    title: "Products | AURALANE",
    description: "Five modular Auralane products help healthcare teams ingest messages, normalize data, monitor delivery, optimize revenue, and activate governed AI.",
    content: `<div id="our-products">
<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">Auralane Product Suite</span>
    <h1 class="ax-h1 mt-4 max-w-[26ch]">Five modular products built on<span class="mt-1.5 block text-[var(--accent)]">one governed healthcare data core.</span></h1>
    <p class="ax-lede mt-5">Deploy individual capabilities or run the complete end-to-end suite—from Windows edge ingestion and FHIR R4 normalization to real-time tracing, X12 revenue intelligence, and approval-gated AI.</p>
    <div class="ax-btn-row mt-8">
      <a class="ax-btn ax-btn-primary" href="/healthcare/products">View Full Healthcare Catalog <span aria-hidden="true">→</span></a>
      <a class="ax-btn ax-btn-ghost" href="/healthcare/pricing">See Pricing</a>
    </div>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="v-grid-2">
      <section id="gateway" class="ax-fcard">
        <span class="ax-label">01 · Edge Ingestion</span>
        <h2>Auralane Healthcare Gateway</h2>
        <p>Receive HL7 v2 over MLLP, X12 EDI, SFTP batches, and REST APIs inside your own network. Enforce mTLS allowlists and hold messages in a durable local queue through outages.</p>
        <code class="v-code-tag">Windows x64 Edge · mTLS · Local Outbox</code>
        <a class="ax-arrow mt-auto" href="/healthcare/products/gateway-agent">Explore Healthcare Gateway</a>
      </section>
      <section id="exchange" class="ax-fcard">
        <span class="ax-label">02 · Normalization &amp; Routing</span>
        <h2>Integration &amp; Exchange</h2>
        <p>Parse incoming clinical and financial payloads, normalize to canonical JSON and validated FHIR R4 profiles, and route reliably to downstream EHRs and partner APIs.</p>
        <code class="v-code-tag">Canonical JSON · FHIR R4 · Validation</code>
        <a class="ax-arrow mt-auto" href="/healthcare/products/integration-engine">Explore Integration &amp; Exchange</a>
      </section>
      <section id="monitor" class="ax-fcard">
        <span class="ax-label">03 · Observability &amp; Replay</span>
        <h2>Operations &amp; Monitoring</h2>
        <p>Follow every message end-to-end with payload lineage, inspect exact segment validation errors, and replay corrected deliveries with full audit receipts.</p>
        <code class="v-code-tag">Trace Lineage · Exception Queue · Replay</code>
        <a class="ax-arrow mt-auto" href="/healthcare/products/monitoring">Explore Operations &amp; Monitoring</a>
      </section>
      <section id="revenue" class="ax-fcard">
        <span class="ax-label">04 · RCM Intelligence</span>
        <h2>Auralane Revenue Intelligence</h2>
        <p>Track eligibility, claim quality, denials, and payment discrepancies by payer across X12 270/271, 837, and 835 transaction streams.</p>
        <code class="v-code-tag">X12 837 / 835 / 270 · Payer Analytics</code>
        <a class="ax-arrow mt-auto" href="/healthcare/products/revenue-intelligence">Explore Revenue Intelligence</a>
      </section>
      <section id="ai" class="ax-fcard v-span-2">
        <span class="ax-label">05 · Operational AI</span>
        <h2>Auralane AI</h2>
        <p>Investigate held messages, summarize interface histories, and surface revenue leakage automatically—grounded strictly in message evidence, with every write action or routing change gated by human approval.</p>
        <code class="v-code-tag">Evidence-Grounded · Human-in-the-Loop Approvals</code>
        <a class="ax-arrow mt-auto" href="/healthcare/products/auralane-ai">Explore Auralane AI</a>
      </section>
    </div>
  </div>
</section>
${closingCta("Product Walkthrough", "See all five products", "running on sample payloads.", "Bring synthetic HL7 or X12 files for a live technical demonstration with our engineering team.", "/healthcare/demo", "Request Technical Demo")}
</div>`,
  },
  {
    path: "/platform",
    title: "Platform | AURALANE",
    description: "Follow how Auralane ingests, governs, transforms, routes, and monitors enterprise data across Healthcare, Retail, and Supply Chain.",
    content: `<div id="our-platform">
<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">Platform Architecture</span>
    <h1 class="ax-h1 mt-4 max-w-[26ch]">Inside the Auralane platform:<span class="mt-1.5 block text-[var(--accent)]">from edge intake to governed AI.</span></h1>
    <p class="ax-lede mt-5">Follow how a message moves from your network to Azure cloud services—and how master data management, governance, and operator controls keep every workflow reliable and auditable.</p>
    <div class="ax-btn-row mt-8">
      <a class="ax-btn ax-btn-primary" href="/healthcare/platform">Explore Healthcare Platform <span aria-hidden="true">→</span></a>
      <a class="ax-btn ax-btn-ghost" href="/auralane">See Live Platform Preview</a>
    </div>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Three-Stage Operating Model</span>
      <h2 class="ax-h2">Deterministic processing<span class="g">with full lineage at every step.</span></h2>
    </div>
    <div class="v-grid-3">
      <section id="intake" class="ax-fcard">
        <span class="v-step-num">01</span>
        <h2>01 Receive and validate</h2>
        <p>The Windows Healthcare Gateway verifies mTLS sender identity and checks required message segments on arrival. A durable local outbox holds messages safely until Azure accepts delivery.</p>
        <a class="ax-arrow mt-auto" href="/healthcare/products/gateway-agent">Auralane Healthcare Gateway</a>
      </section>
      <section id="routing" class="ax-fcard">
        <span class="v-step-num">02</span>
        <h2>02 Deliver and route</h2>
        <p>Messages land in Azure Service Bus or Blob Storage—in Auralane's cloud or yours. Integration &amp; Exchange maps fields to canonical JSON and FHIR R4 and routes each event to its target.</p>
        <a class="ax-arrow mt-auto" href="/healthcare/products/integration-engine">Integration &amp; Exchange</a>
      </section>
      <section id="review" class="ax-fcard">
        <span class="v-step-num">03</span>
        <h2>03 Trace and resolve</h2>
        <p>Operators inspect end-to-end lineage, review AI-summarized root causes on held messages, and approve corrective retries without risking silent data loss.</p>
        <a class="ax-arrow mt-auto" href="/healthcare/platform">Explore full Healthcare Platform</a>
      </section>
    </div>
  </div>
</section>

<section class="ax-section kv-tint">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Cross-Vertical Foundation</span>
      <h2 class="ax-h2">Master Data Management &amp; Governance<span class="g">shared across every industry we serve.</span></h2>
      <p class="ax-lede">Whether reconciling patient MRNs across clinics, SKU catalogs across retail stores, or carrier/location codes across distribution centers, Auralane builds on one clean data discipline.</p>
    </div>
    <div class="v-grid-3">
      <article class="ax-fcard"><span class="ax-label">Healthcare</span><h3>Patient, Provider &amp; Payer MDM</h3><p>Consistent identifiers and validated FHIR/X12 schemas connecting EHRs, labs, imaging centers, and billing workflows.</p><a class="ax-arrow mt-auto" href="/healthcare">Explore Healthcare</a></article>
      <article class="ax-fcard"><span class="ax-label">Retail</span><h3>Product, Store &amp; Inventory MDM</h3><p>Synchronized catalog, pricing, and real-time ATP inventory across digital storefronts, ActiveStore POS, and OMS.</p><a class="ax-arrow mt-auto" href="/retail">Explore Retail</a></article>
      <article class="ax-fcard"><span class="ax-label">Supply Chain</span><h3>Facility, Load &amp; Carrier MDM</h3><p>Clean warehouse, item-dimension, and carrier master records aligning Manhattan Active and Blue Yonder execution.</p><a class="ax-arrow mt-auto" href="/supply-chain">Explore Supply Chain</a></article>
    </div>
  </div>
</section>
${closingCta("Architecture Review", "Want to see how Auralane", "fits your cloud & security model?", "Review deployment topologies, tenant isolation, and integration patterns with our architects.", "/contact", "Book a demo")}
</div>`,
  },
  {
    path: "/who-we-serve",
    title: "Who We Serve | AURALANE",
    description: "Find Auralane products and implementation services tailored to hospitals, labs, health tech vendors, billing teams, retailers, and logistics operators.",
    content: `<div id="who-we-serve">
<section class="inner-hero" id="top">
  <div class="ax-wrap">
    <span class="ax-label">Industries &amp; Teams</span>
    <h1 class="ax-h1 mt-4 max-w-[26ch]">Built for the teams running<span class="mt-1.5 block text-[var(--accent)]">clinical, retail, and logistics operations.</span></h1>
    <p class="ax-lede mt-5">From hospital interface engineers and revenue cycle leaders to omnichannel merchants and distribution directors, Auralane delivers systems tailored to your workflows.</p>
  </div>
</section>

<section class="ax-section">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Healthcare Ecosystem</span>
      <h2 class="ax-h2">Clinical, diagnostic, and revenue teams<span class="g">connected without brittle point-to-point scripts.</span></h2>
    </div>
    <div class="v-grid-3">
      <section id="hospitals" class="ax-fcard">
        <span class="ax-label">Providers</span>
        <h2>Hospitals and health systems</h2>
        <p>Interface teams connect EHRs and departmental clinical systems using HL7 v2, MLLP, and FHIR R4 with full message auditability and outage resilience.</p>
        <a class="ax-arrow mt-auto" href="/healthcare/industries/hospitals">Hospitals &amp; Health Systems</a>
      </section>
      <section id="labs" class="ax-fcard">
        <span class="ax-label">Diagnostics &amp; ISVs</span>
        <h2>Laboratories and health tech vendors</h2>
        <p>Lab and software integration teams exchange orders and results with hospital partners faster and trace every delivery across customer tenants.</p>
        <a class="ax-arrow mt-auto" href="/healthcare/industries/laboratories">Laboratories &amp; Vendors</a>
      </section>
      <section id="billing" class="ax-fcard">
        <span class="ax-label">Revenue Cycle</span>
        <h2>Revenue cycle teams</h2>
        <p>Billing and RCM leaders use X12 eligibility, claim, and remittance streams to catch errors pre-submission and investigate payer denials rapidly.</p>
        <a class="ax-arrow mt-auto" href="/healthcare/products/revenue-intelligence">Auralane Revenue Intelligence</a>
      </section>
    </div>
  </div>
</section>

<section class="ax-section kv-tint">
  <div class="ax-wrap">
    <div class="ax-sec-head">
      <span class="ax-label">Retail &amp; Supply Chain</span>
      <h2 class="ax-h2">Merchants, store leaders, and<span class="g">distribution networks operating at scale.</span></h2>
    </div>
    <div class="v-grid-2">
      <section id="retailers" class="ax-fcard">
        <span class="ax-label">Omnichannel Retail</span>
        <h2>Retailers and store teams</h2>
        <p>Merchants, planners, and store operations teams use Manhattan Active and Blue Yonder to unify inventory visibility, checkout speed, pickup, and ship-from-store fulfillment.</p>
        <a class="ax-arrow mt-auto" href="/solutions#commerce">Omnichannel Retail</a>
      </section>
      <section id="distribution" class="ax-fcard">
        <span class="ax-label">Warehousing &amp; Fleet</span>
        <h2>Distributors and logistics teams</h2>
        <p>Warehouse and transportation leaders connect receiving, wave picking, load planning, and carrier dispatch across Manhattan Active and Blue Yonder platforms.</p>
        <a class="ax-arrow mt-auto" href="/solutions#logistics">Warehouse &amp; Transportation</a>
      </section>
    </div>
  </div>
</section>
${closingCta("Built For Your Team", "See Auralane configured", "for your organization.", "Explore a live demo aligned to your industry, systems, and governance requirements.", "/healthcare/who-we-serve", "Healthcare Ecosystem")}
</div>`,
  },
];
