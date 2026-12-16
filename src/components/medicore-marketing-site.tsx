import { useEffect, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  HeartPulse,
  LockKeyhole,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { MediCoreDashboard } from "@/components/medicore-dashboard";

const demoEmail = "hello@medicore.ai";
const demoHref = `mailto:${demoEmail}?subject=Request%20a%20MediCore%20AI%20demo&body=Hello%20MediCore%20team%2C%0A%0AI%27d%20like%20to%20learn%20more%20about%20a%20MediCore%20AI%20demo.%0A`;

const quickFeatures = [
  { title: "AI diagnostics", detail: "Support clinical insight", icon: BrainCircuit },
  { title: "Real-time monitoring", detail: "Stay close to patient signals", icon: Activity },
  { title: "Risk prediction", detail: "Surface what needs a look", icon: ShieldCheck },
  { title: "Hospital intelligence", detail: "Connect the wider picture", icon: Network },
] as const;

const platformFeatures = [
  {
    index: "01",
    title: "Clinical intelligence",
    description: "Bring monitoring, diagnostics, and decision support into one clear view for care teams.",
    icon: Stethoscope,
    className: "feature-clinical",
  },
  {
    index: "02",
    title: "Continuous awareness",
    description: "Follow changing patient signals and emerging risk across the care journey.",
    icon: Activity,
    className: "feature-monitoring",
  },
  {
    index: "03",
    title: "Operational clarity",
    description: "Connect hospital activity, capacity, and team workflows in a shared operational picture.",
    icon: Network,
    className: "feature-operations",
  },
] as const;

const capabilityFeatures = [
  { title: "AI-assisted diagnostics", text: "Bring relevant context together for a more informed clinical review.", icon: BrainCircuit },
  { title: "Live patient monitoring", text: "Keep an evolving view of vital signs and patient activity.", icon: Activity },
  { title: "Risk prediction", text: "Help teams notice changing patterns and prioritize attention.", icon: ShieldCheck },
  { title: "Hospital operations", text: "See care delivery and facility workflows side by side.", icon: Network },
] as const;

const careRoles = ["Clinical leadership", "Nursing & care teams", "Hospital operations", "Health technology"];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a aria-label="MediCore AI home" className={compact ? "brand brand-compact" : "brand"} href="#top">
      <span className="brand-mark"><HeartPulse aria-hidden="true" /></span>
      <span className="brand-name">MediCore <strong>AI</strong></span>
    </a>
  );
}

function AccessNotice({ onClose }: { onClose: () => void }) {
  return (
    <div className="dialog-backdrop" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div aria-labelledby="access-title" aria-modal="true" className="access-dialog" role="dialog">
        <button aria-label="Close sign-in information" className="dialog-close" onClick={onClose} type="button">
          <X size={18} aria-hidden="true" />
        </button>
        <span className="dialog-mark"><LockKeyhole size={21} aria-hidden="true" /></span>
        <p className="eyebrow">PRODUCT ACCESS</p>
        <h2 id="access-title">Sign in through your MediCore portal.</h2>
        <p className="dialog-copy">This public website preview does not collect credentials or connect to a sign-in service. Your organization’s existing MediCore portal remains the place to access the product.</p>
        <a className="button button-primary dialog-cta" href={demoHref}>
          Ask about product access <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <p className="dialog-footnote">No login details are requested or stored here.</p>
      </div>
    </div>
  );
}

export function MediCoreMarketingSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);

  useEffect(() => {
    if (!accessOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAccessOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [accessOpen]);

  return (
    <main className="marketing-site" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="site-header-inner">
          <Brand />
          <nav aria-label="Main navigation" className={menuOpen ? "site-navigation is-open" : "site-navigation"} id="site-navigation">
            <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a>
            <a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          </nav>
          <div className="header-actions">
            <button className="sign-in-link" onClick={() => { setMenuOpen(false); setAccessOpen(true); }} type="button">Sign in</button>
            <a className="button button-primary header-demo" href="#demo">Request a demo <ArrowUpRight size={15} aria-hidden="true" /></a>
            <button
              aria-controls="site-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <div id="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-ambient hero-ambient-one" />
          <div className="hero-ambient hero-ambient-two" />
          <div className="hero-layout page-container">
            <div className="hero-copy">
              <div className="pulse-badge"><span className="pulse-indicator" /> THE LIVING PULSE</div>
              <p className="hero-overline">THE INTELLIGENCE BEHIND BETTER CARE</p>
              <h1 id="hero-title">Smarter care.<br />Faster <span>decisions.</span></h1>
              <p className="hero-description">AI-powered monitoring, diagnostics, and hospital intelligence for modern healthcare systems.</p>
              <div className="hero-actions">
                <a className="button button-primary button-large" href="#demo">Request a demo <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="button button-outline button-large" href="#platform">Explore the platform <ArrowDownRight size={17} aria-hidden="true" /></a>
              </div>

              <div className="quick-feature-grid" aria-label="MediCore AI platform highlights">
                {quickFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div className="quick-feature" key={feature.title}>
                      <span className="quick-feature-icon"><Icon size={18} aria-hidden="true" /></span>
                      <span><strong>{feature.title}</strong><small>{feature.detail}</small></span>
                    </div>
                  );
                })}
              </div>

              <div className="hero-credibility">
                <span><ShieldCheck size={15} aria-hidden="true" /> Designed for responsible care</span>
                <span className="credibility-divider" />
                <span><UsersRound size={15} aria-hidden="true" /> Built around care teams</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-corner visual-corner-top" />
              <div className="visual-corner visual-corner-bottom" />
              <MediCoreDashboard />
            </div>
          </div>

          <div className="hero-base page-container">
            <div className="care-team-label">
              <span className="section-overline">MADE FOR THE PEOPLE MOVING CARE FORWARD</span>
              <span className="care-team-note">A shared language for the whole care system</span>
            </div>
            <div className="care-role-list">
              {careRoles.map((role) => <span className="care-role" key={role}><Check size={13} aria-hidden="true" /> {role}</span>)}
            </div>
          </div>
        </section>

        <section className="platform-section section-space" id="platform" aria-labelledby="platform-title">
          <div className="page-container">
            <div className="section-heading section-heading-split">
              <div>
                <p className="eyebrow"><span /> ONE CONNECTED VIEW</p>
                <h2 id="platform-title">A clearer picture.<br /><span>A calmer way forward.</span></h2>
              </div>
              <p className="section-intro">MediCore AI brings clinical signals and hospital operations into a thoughtful, connected experience—so teams can spend less time joining the dots.</p>
            </div>
            <div className="platform-card-grid">
              {platformFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article className={`platform-card ${feature.className}`} key={feature.title}>
                    <div className="platform-card-top"><span>{feature.index} / PLATFORM</span><Icon size={21} aria-hidden="true" /></div>
                    <div className="platform-card-copy"><h3>{feature.title}</h3><p>{feature.description}</p></div>
                    <span className="platform-card-link" aria-hidden="true"><ArrowUpRight size={17} /></span>
                    <div className="platform-card-glow" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="solutions-section section-space" id="solutions" aria-labelledby="solutions-title">
          <div className="page-container solutions-layout">
            <div className="solutions-visual" aria-hidden="true">
              <div className="solutions-orbit orbit-outer" />
              <div className="solutions-orbit orbit-middle" />
              <div className="solutions-orbit orbit-inner" />
              <div className="solutions-core"><HeartPulse size={40} /></div>
              <div className="orbit-node node-one"><Activity size={16} /></div>
              <div className="orbit-node node-two"><BrainCircuit size={16} /></div>
              <div className="orbit-node node-three"><Network size={16} /></div>
              <div className="solutions-label label-one">CLINICAL SIGNALS <span /></div>
              <div className="solutions-label label-two"><span /> OPERATIONAL CONTEXT</div>
            </div>
            <div className="solutions-copy">
              <p className="eyebrow"><span /> CONNECTED INTELLIGENCE</p>
              <h2 id="solutions-title">Designed for the complexity of <span>real care.</span></h2>
              <p className="section-intro">Care is a network of people, patients, and decisions. MediCore helps bring the important pieces closer together—without losing sight of the human beings at the center.</p>
              <div className="solution-points">
                <div><span className="solution-check"><Check size={14} /></span><span><strong>One shared view</strong><small>Connect patient monitoring and hospital context.</small></span></div>
                <div><span className="solution-check"><Check size={14} /></span><span><strong>Signals with context</strong><small>Make evolving information easier for teams to review.</small></span></div>
                <div><span className="solution-check"><Check size={14} /></span><span><strong>People in control</strong><small>Keep clinical judgment at the center of every workflow.</small></span></div>
              </div>
              <a className="text-link" href="#features">Explore platform capabilities <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="capabilities-section section-space" id="features" aria-labelledby="capabilities-title">
          <div className="page-container">
            <div className="section-heading section-heading-center">
              <p className="eyebrow"><span /> PLATFORM CAPABILITIES</p>
              <h2 id="capabilities-title">Intelligence that moves<br /><span>with your team.</span></h2>
              <p className="section-intro">A connected set of capabilities, designed to make the complex feel more navigable.</p>
            </div>
            <div className="capability-grid">
              {capabilityFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <article className="capability-card" key={feature.title}>
                    <div className="capability-card-top"><span className="capability-icon"><Icon size={20} aria-hidden="true" /></span><span className="capability-number">0{index + 1}</span></div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                    <span className="capability-line" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="operations-section section-space" id="operations" aria-labelledby="operations-title">
          <div className="page-container operations-layout">
            <div className="operations-copy">
              <p className="eyebrow"><span /> FROM SIGNAL TO SHARED UNDERSTANDING</p>
              <h2 id="operations-title">Hospital intelligence,<br /><span>in the rhythm of care.</span></h2>
              <p className="section-intro">Bring the daily pulse of a hospital into one considered view—from patient signals to the wider operational picture.</p>
              <a className="button button-outline" href="#demo">See how it comes together <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="workflow-panel">
              <div className="workflow-panel-header"><span className="workflow-live"><span /> THE CARE LOOP</span><span className="workflow-time">A connected workflow</span></div>
              <div className="workflow-step">
                <span className="workflow-step-icon"><Activity size={17} aria-hidden="true" /></span>
                <div><small>01 · NOTICE</small><strong>See the signal</strong><p>Bring monitoring information into view.</p></div>
                <ChevronRight className="workflow-arrow" size={17} aria-hidden="true" />
              </div>
              <div className="workflow-connector"><span /></div>
              <div className="workflow-step">
                <span className="workflow-step-icon"><Sparkles size={17} aria-hidden="true" /></span>
                <div><small>02 · UNDERSTAND</small><strong>Find the context</strong><p>Review related clinical and operational details.</p></div>
                <ChevronRight className="workflow-arrow" size={17} aria-hidden="true" />
              </div>
              <div className="workflow-connector"><span /></div>
              <div className="workflow-step">
                <span className="workflow-step-icon"><UsersRound size={17} aria-hidden="true" /></span>
                <div><small>03 · RESPOND</small><strong>Keep people in the loop</strong><p>Support coordinated, human-led decisions.</p></div>
                <Check className="workflow-complete" size={17} aria-hidden="true" />
              </div>
              <div className="workflow-footnote"><ShieldCheck size={14} aria-hidden="true" /> Designed to support—not replace—clinical judgment.</div>
            </div>
          </div>
        </section>

        <section className="trust-section section-space" id="about" aria-labelledby="trust-title">
          <div className="page-container trust-layout">
            <div className="trust-copy">
              <p className="eyebrow"><span /> HUMAN-FIRST BY DESIGN</p>
              <h2 id="trust-title">Trust grows when<br /><span>people stay in control.</span></h2>
              <p className="section-intro">Healthcare intelligence should create clarity, not distance. The MediCore experience is shaped around transparency, thoughtful access, and human oversight.</p>
              <div className="trust-commitment"><span className="trust-shield"><ShieldCheck size={19} aria-hidden="true" /></span><span><strong>Clear by design</strong><small>This preview makes no compliance certification or customer endorsement claims.</small></span></div>
            </div>
            <div className="trust-principles">
              <article className="trust-principle"><span>01</span><div><h3>Human oversight</h3><p>AI is a support for clinical teams, never a substitute for their expertise.</p></div><UsersRound size={19} aria-hidden="true" /></article>
              <article className="trust-principle"><span>02</span><div><h3>Intentional access</h3><p>Keep information and workflows aligned with each organization’s environment.</p></div><LockKeyhole size={19} aria-hidden="true" /></article>
              <article className="trust-principle"><span>03</span><div><h3>Transparent context</h3><p>Give teams a clearer view of the information behind each workflow.</p></div><Sparkles size={19} aria-hidden="true" /></article>
            </div>
          </div>
        </section>

        <section className="demo-section" id="demo" aria-labelledby="demo-title">
          <div className="demo-glow" />
          <div className="page-container demo-inner">
            <div className="demo-badge"><Zap size={14} aria-hidden="true" /> A MORE CONNECTED VIEW OF CARE</div>
            <h2 id="demo-title">Let’s make room<br />for <span>better decisions.</span></h2>
            <p>See how MediCore AI could fit the way your teams work.</p>
            <a className="button button-primary button-large" href={demoHref}>Request a private walkthrough <ArrowUpRight size={17} aria-hidden="true" /></a>
            <small className="demo-contact-note">Opens an email draft to <a href={`mailto:${demoEmail}`}>{demoEmail}</a></small>
          </div>
        </section>
      </div>

      <footer className="site-footer">
        <div className="page-container footer-main">
          <div className="footer-brand-column">
            <Brand compact />
            <p>Healthcare intelligence, with people at its heart.</p>
          </div>
          <div className="footer-links-group"><span>Explore</span><a href="#platform">Platform</a><a href="#solutions">Solutions</a><a href="#features">Features</a></div>
          <div className="footer-links-group"><span>Company</span><a href="#about">About MediCore</a><a href="#demo">Request a demo</a><button onClick={() => setAccessOpen(true)} type="button">Sign in</button></div>
          <div className="footer-note"><span className="footer-pulse"><HeartPulse size={16} aria-hidden="true" /></span><p>Thoughtful technology for the people who care.</p></div>
        </div>
        <div className="page-container footer-bottom"><span>© {new Date().getFullYear()} MediCore AI</span><span>Marketing preview · no live patient data</span><a href="#top">Back to top ↑</a></div>
      </footer>

      {accessOpen && <AccessNotice onClose={() => setAccessOpen(false)} />}
    </main>
  );
}