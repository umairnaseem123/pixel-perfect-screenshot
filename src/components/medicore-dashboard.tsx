import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BedDouble,
  BrainCircuit,
  HeartPulse,
  LayoutDashboard,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import heartArt from "@/assets/medicore-heart.asset.json";

const dashboardTabs = ["Overview", "Patients", "Analytics", "Operations"] as const;

const vitalReadings = [
  { label: "Heart rate", value: "72", unit: "bpm", tone: "mint", path: "M0 16 C8 16 8 8 15 9 S22 22 29 13 40 14 48 5 57 13 64 9" },
  { label: "Blood pressure", value: "120/80", unit: "mmHg", tone: "cyan", path: "M0 12 C9 10 10 15 17 13 S25 7 32 12 41 16 48 9 57 12 64 6" },
  { label: "Oxygen saturation", value: "98", unit: "% SpO₂", tone: "violet", path: "M0 18 C8 16 8 12 17 14 S24 8 32 11 42 13 49 6 57 10 64 4" },
  { label: "Respiratory rate", value: "18", unit: "br/min", tone: "gold", path: "M0 16 C7 12 12 15 18 10 S27 13 32 8 41 14 48 10 57 13 64 6" },
] as const;

function MiniSparkline({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" className="vital-sparkline" viewBox="0 0 64 24" preserveAspectRatio="none">
      <path d={path} />
    </svg>
  );
}

export function MediCoreDashboard() {
  const [activeTab, setActiveTab] = useState<(typeof dashboardTabs)[number]>("Overview");

  return (
    <div className="dashboard-perspective" aria-label="Illustrative MediCore AI product interface">
      <div className="dashboard-window">
        <header className="dashboard-topbar">
          <div className="dashboard-brand">
            <span className="dashboard-brand-mark"><HeartPulse size={18} aria-hidden="true" /></span>
            <span>MediCore <strong>AI</strong></span>
          </div>
          <nav className="dashboard-tabs" aria-label="Dashboard preview sections">
            {dashboardTabs.map((tab) => (
              <button
                aria-pressed={activeTab === tab}
                className={activeTab === tab ? "dashboard-tab is-active" : "dashboard-tab"}
                key={tab}
                onClick={() => setActiveTab(tab)}
                type="button"
              >
                {tab}
              </button>
            ))}
          </nav>
          <span className="dashboard-avatar" aria-label="Illustrative care team profile">SC</span>
        </header>

        <div className="dashboard-layout">
          <aside className="dashboard-rail" aria-label="Illustrative product navigation">
            <span className="rail-icon is-selected" aria-label="Overview"><LayoutDashboard size={17} /></span>
            <span className="rail-icon" aria-label="Patient activity"><Activity size={17} /></span>
            <span className="rail-icon" aria-label="Care teams"><UsersRound size={17} /></span>
            <span className="rail-icon" aria-label="Bed occupancy"><BedDouble size={17} /></span>
            <span className="rail-icon" aria-label="Security"><ShieldCheck size={17} /></span>
          </aside>

          <div className="dashboard-main">
            <div className="dashboard-welcome">
              <div>
                <p className="dashboard-eyebrow">{activeTab} · care intelligence</p>
                <h2>Your hospital, connected.</h2>
                <p>A shared view of clinical activity and hospital operations.</p>
              </div>
              <span className="sample-stamp"><span /> Sample interface</span>
            </div>

            <div className="dashboard-primary-grid">
              <div className="overview-column">
                <section className="dashboard-card patient-card" aria-label="Illustrative patient overview">
                  <div className="card-heading">
                    <span>Patient overview</span>
                    <UsersRound size={14} aria-hidden="true" />
                  </div>
                  <div className="patient-number">1,248</div>
                  <p className="card-caption">Example patient records</p>
                  <div className="connected-meter"><span /></div>
                  <p className="meter-note">Illustrative interface value</p>
                </section>

                <section className="dashboard-card alert-card" aria-label="Illustrative critical alerts panel">
                  <div className="card-heading">
                    <span>Critical alerts</span>
                    <AlertTriangle size={14} aria-hidden="true" />
                  </div>
                  <div className="alert-count"><strong>07</strong><span>sample signals</span></div>
                  <p className="card-caption">Example queue · no live patient data</p>
                </section>
              </div>

              <section className="heart-stage" aria-label="Illustrative 3D anatomical heart scan">
                <div className="heart-grid" />
                <div className="scan-orbit scan-orbit-one" />
                <div className="scan-orbit scan-orbit-two" />
                <div className="scan-floor" />
                <img
                  alt="Luminous 3D anatomical heart surrounded by a holographic medical scan"
                  className="heart-art"
                  fetchPriority="high"
                  height="1472"
                  src={heartArt.url}
                  width="1104"
                />
                <span className="scan-label"><span className="scan-dot" /> ANATOMY SCAN · CONCEPT</span>
                <div className="ai-assistant-card">
                  <span className="assistant-icon"><BrainCircuit size={15} aria-hidden="true" /></span>
                  <div>
                    <strong>AI diagnosis assistant</strong>
                    <p>Illustrative interface · no diagnosis generated</p>
                  </div>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </div>
                <span className="heart-stage-footnote">Concept visualization</span>
              </section>

              <div className="vitals-column" aria-label="Illustrative vital sign cards">
                {vitalReadings.map((reading) => (
                  <article className={`vital-card vital-${reading.tone}`} key={reading.label}>
                    <div className="vital-topline"><span>{reading.label}</span><span className="vital-indicator" /></div>
                    <div className="vital-reading"><strong>{reading.value}</strong><span>{reading.unit}</span></div>
                    <MiniSparkline path={reading.path} />
                  </article>
                ))}
              </div>
            </div>

            <div className="dashboard-secondary-grid">
              <section className="dashboard-card trend-card" aria-label="Illustrative live vitals trend chart">
                <div className="card-heading trend-heading">
                  <span>Live vitals trend <small>sample view</small></span>
                  <span className="trend-period">24 hours <span>⌄</span></span>
                </div>
                <div className="trend-chart-wrap">
                  <div className="chart-y-labels" aria-hidden="true"><span>160</span><span>120</span><span>80</span><span>40</span></div>
                  <svg className="trend-chart" role="img" aria-label="Decorative sample chart with four illustrative trend lines" viewBox="0 0 320 110" preserveAspectRatio="none">
                    <path className="chart-grid-line" d="M0 12H320 M0 40H320 M0 68H320 M0 96H320" />
                    <path className="chart-line chart-line-mint" d="M0 34 L16 31 L32 38 L48 33 L64 29 L80 35 L96 41 L112 32 L128 29 L144 36 L160 40 L176 30 L192 28 L208 36 L224 42 L240 31 L256 29 L272 34 L288 38 L304 29 L320 34" />
                    <path className="chart-line chart-line-cyan" d="M0 63 L16 58 L32 66 L48 62 L64 60 L80 66 L96 68 L112 59 L128 62 L144 60 L160 55 L176 63 L192 66 L208 57 L224 59 L240 65 L256 62 L272 56 L288 64 L304 61 L320 58" />
                    <path className="chart-line chart-line-gold" d="M0 79 L16 75 L32 82 L48 78 L64 74 L80 80 L96 86 L112 77 L128 72 L144 80 L160 84 L176 75 L192 77 L208 83 L224 85 L240 76 L256 73 L272 79 L288 83 L304 75 L320 79" />
                    <path className="chart-line chart-line-violet" d="M0 94 L16 90 L32 97 L48 92 L64 94 L80 90 L96 96 L112 91 L128 88 L144 94 L160 99 L176 91 L192 90 L208 96 L224 99 L240 92 L256 88 L272 95 L288 98 L304 89 L320 92" />
                  </svg>
                </div>
                <div className="chart-x-labels" aria-hidden="true"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
              </section>

              <section className="dashboard-card queue-card" aria-label="Illustrative emergency queue">
                <div className="card-heading"><span>Emergency queue</span><span className="queue-open">Example</span></div>
                <div className="queue-row"><span className="queue-dot queue-red" /><span>Case 04 <small>Review</small></span><strong>03 min</strong></div>
                <div className="queue-row"><span className="queue-dot queue-amber" /><span>Case 12 <small>Observe</small></span><strong>08 min</strong></div>
                <div className="queue-row"><span className="queue-dot queue-gold" /><span>Case 18 <small>Review</small></span><strong>15 min</strong></div>
                <div className="queue-row"><span className="queue-dot queue-green" /><span>Case 21 <small>Stable</small></span><strong>28 min</strong></div>
              </section>

              <section className="dashboard-card occupancy-card" aria-label="Illustrative bed occupancy chart">
                <div className="card-heading"><span>Bed occupancy</span><BedDouble size={14} aria-hidden="true" /></div>
                <div className="occupancy-content">
                  <div className="occupancy-ring">
                    <svg viewBox="0 0 100 100" role="img" aria-label="Illustrative occupancy: 78 percent">
                      <circle className="occupancy-track" cx="50" cy="50" r="39" />
                      <circle className="occupancy-value" cx="50" cy="50" r="39" />
                    </svg>
                    <strong>78<small>%</small></strong>
                  </div>
                  <span>sample<br />occupancy</span>
                </div>
              </section>
            </div>

            <section className="operations-strip" aria-label="Illustrative hospital operations summary">
              <div className="operations-title"><span>Operations overview</span><small>Illustrative values</small></div>
              <div className="operation-metric"><span>Procedures</span><strong>24</strong><small>sample count</small></div>
              <div className="operation-metric"><span>Discharges</span><strong>18</strong><small>sample count</small></div>
              <div className="operation-metric"><span>Revenue</span><strong>$248K</strong><small>sample value</small></div>
              <div className="operation-metric"><span>Average stay</span><strong>4.2 <i>days</i></strong><small>sample value</small></div>
            </section>
            <p className="dashboard-disclaimer">All figures, patient records, trends, and alert examples are fictional interface samples — not live data or clinical guidance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}