import { useState, useEffect, useRef } from 'react';
import './App.css';

/* ── Status Bar (iOS-style) ── */
function StatusBar({ light = false }) {
  const c = light ? '#111' : '#fff';
  return (
    <div className="sb">
      <span className="sb-time" style={{ color: c }}>9:41</span>
      <div className="sb-icons">
        <svg width="16" height="12" viewBox="0 0 16 12" fill={c}><path d="M1 7h2v4H1zM5 5h2v6H5zM9 3h2v8H9zM13 1h2v10h-2z" opacity=".9" /></svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill={c}><path d="M7.5 3.6a5.2 5.2 0 0 1 3.6 1.4l1-1.1A6.8 6.8 0 0 0 7.5 2a6.8 6.8 0 0 0-4.6 1.9l1 1.1A5.2 5.2 0 0 1 7.5 3.6zM7.5 6.4a3 3 0 0 1 2 .8l1-1.1a4.4 4.4 0 0 0-6 0l1 1.1a3 3 0 0 1 2-.8z" opacity=".9" /><circle cx="7.5" cy="9" r="1.2" /></svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0" y="1" width="22" height="10" rx="2" stroke={c} strokeWidth="1" /><rect x="2" y="3" width="15" height="6" rx="1" fill={c} /><path d="M23 4.5v3a1.5 1.5 0 000-3z" fill={c} opacity=".4" /></svg>
      </div>
    </div>
  );
}

/* ── Phone Shell ── */
function Phone({ children, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-bezel">
        <div className="phone-screen">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ══ SCREEN 1: Carbon Dashboard ══ */
function ScreenDashboard() {
  return (
    <div className="scr scr--light">
      <StatusBar light />
      <div className="scr-nav scr-nav--light">
        <span className="scr-nav-title" style={{ color: '#111' }}>My Carbon Budget</span>
        <div className="scr-nav-avatar" style={{ overflow: 'hidden', padding: 0, background: '#10B981' }}>
          <span style={{ color: '#fff', fontSize: '.6rem', fontWeight: 800 }}>AI</span>
        </div>
      </div>
      <div className="scr-profit-block">
        <span className="scr-profit-label">ESG Tokens Earned</span>
        <span className="scr-profit-amount">142.8 ESG</span>
        <div className="scr-profit-row">
          <span className="scr-profit-badge scr-profit-badge--up">+23.6%</span>
          <span className="scr-profit-sub">Saved 4.2 kWh this month</span>
        </div>
      </div>
      {/* carbon savings chart */}
      <div className="scr-chart">
        <svg viewBox="0 0 240 60" fill="none" className="scr-chart-svg">
          <defs>
            <linearGradient id="cg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 50 L20 46 L40 44 L60 40 L80 35 L100 30 L120 26 L140 20 L160 17 L180 14 L200 10 L220 7 L240 5" stroke="#10B981" strokeWidth="2" fill="none" />
          <path d="M0 50 L20 46 L40 44 L60 40 L80 35 L100 30 L120 26 L140 20 L160 17 L180 14 L200 10 L220 7 L240 5 L240 60 L0 60Z" fill="url(#cg2)" />
        </svg>
        <div className="scr-chart-labels">
          <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
        </div>
      </div>
      {/* carbon budget bar */}
      <div className="scr-budget-wrap">
        <div className="scr-budget-row">
          <span className="scr-budget-label">Monthly Carbon Budget</span>
          <span className="scr-budget-value">62% remaining</span>
        </div>
        <div className="scr-budget-track">
          <div className="scr-budget-fill" style={{ width: '38%' }} />
        </div>
      </div>
      {/* agent usage list */}
      <div className="scr-holdings">
        {[
          { ticker: 'GPT-4o', name: 'OpenAI inference', pct: '−1.2 kWh', val: '38.4 ESG' },
          { ticker: 'Claude', name: 'Anthropic inference', pct: '−0.8 kWh', val: '25.1 ESG' },
          { ticker: 'Llama3', name: 'Local sLLM (saved)', pct: '+2.4 kWh saved', val: '79.3 ESG' },
        ].map((s) => (
          <div key={s.ticker} className="scr-holding">
            <div className="scr-holding-left">
              <div className="scr-holding-icon">{s.ticker[0]}</div>
              <div>
                <p className="scr-holding-ticker">{s.ticker}</p>
                <p className="scr-holding-name">{s.name}</p>
              </div>
            </div>
            <div className="scr-holding-right">
              <p className="scr-holding-val">{s.val}</p>
              <p className="scr-holding-pct">{s.pct}</p>
            </div>
          </div>
        ))}
      </div>
      {/* bottom nav */}
      <div className="scr-tab-bar">
        <div className="scr-tab scr-tab--active">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" /></svg>
          <span>Home</span>
        </div>
        <div className="scr-tab">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity=".35"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" /></svg>
          <span>Claim</span>
        </div>
        <div className="scr-tab">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity=".35"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" /></svg>
          <span>Alerts</span>
        </div>
        <div className="scr-tab">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity=".35"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}

/* ══ SCREEN 2: Proof-of-Savings Detail ══ */
function ScreenPoS() {
  return (
    <div className="scr scr--light">
      <StatusBar light />
      <div className="scr-nav scr-nav--light">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
        <span className="scr-nav-title" style={{ color: '#111' }}>Llama3 — Savings Detail</span>
        <div style={{ width: 20 }} />
      </div>
      <div className="scr-detail-top">
        <div className="scr-detail-ticker-row">
          <div className="scr-holding-icon">🦙</div>
          <div>
            <p className="scr-detail-ticker">Llama 3.2 (3B)</p>
            <p className="scr-detail-name">Local sLLM — on-device</p>
          </div>
        </div>
        <p className="scr-detail-price">2.41 kWh saved</p>
        <p className="scr-detail-change">+79.3 ESG this cycle</p>
      </div>
      {/* PoS card */}
      <div className="scr-lock-card">
        <div className="scr-lock-header">
          <div className="scr-lock-indicator" />
          <span className="scr-lock-title">Proof-of-Savings Active</span>
        </div>
        <div className="scr-lock-rules">
          <div className="scr-lock-rule">
            <span className="scr-lock-rule-label">Monthly quota</span>
            <span className="scr-lock-rule-value">6.0 kWh</span>
          </div>
          <div className="scr-lock-rule">
            <span className="scr-lock-rule-label">Used so far</span>
            <span className="scr-lock-rule-value scr-lock-rule-value--green">3.59 kWh</span>
          </div>
          <div className="scr-lock-rule">
            <span className="scr-lock-rule-label">Days remaining</span>
            <span className="scr-lock-rule-value">11 days</span>
          </div>
        </div>
        <div className="scr-lock-progress">
          <div className="scr-lock-progress-bar" style={{ width: '59.8%' }} />
        </div>
        <p className="scr-lock-progress-text">Budget used 59.8%</p>
      </div>
      {/* claim button */}
      <div className="scr-btn-group">
        <button className="scr-btn scr-btn--buy">Verify with World ID</button>
        <button className="scr-btn scr-btn--sell-disabled" disabled>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          Claim locked
        </button>
      </div>
    </div>
  );
}

/* ══ SCREEN 3: SDK Integration ══ */
function ScreenSDK() {
  return (
    <div className="scr scr--light">
      <StatusBar light />
      <div className="scr-nav scr-nav--light">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
        <span className="scr-nav-title" style={{ color: '#111' }}>SDK Setup</span>
        <div style={{ width: 20 }} />
      </div>
      <div className="scr-auto-content">
        <div className="scr-auto-toggle-row">
          <span className="scr-auto-label">Background Daemon</span>
          <div className="scr-toggle scr-toggle--on"><div className="scr-toggle-dot" /></div>
        </div>

        <div className="scr-auto-card">
          <p className="scr-auto-card-label">Hardware TDP Profile</p>
          <p className="scr-auto-card-amount">Apple M3 Max</p>
        </div>

        <div className="scr-auto-card">
          <p className="scr-auto-card-label">Grid Carbon Intensity</p>
          <p className="scr-auto-card-value">KR · 415 gCO₂/kWh</p>
        </div>

        <div className="scr-auto-alloc">
          <p className="scr-auto-card-label">Energy Sources Tracked</p>
          <div className="scr-auto-alloc-bar">
            <div className="scr-ab scr-ab--1" style={{ width: '55%' }} />
            <div className="scr-ab scr-ab--2" style={{ width: '30%' }} />
            <div className="scr-ab scr-ab--3" style={{ width: '15%' }} />
          </div>
          <div className="scr-auto-alloc-list">
            <div className="scr-alloc-item"><span className="scr-alloc-dot scr-alloc-dot--1" /><span>CPU/NPU load</span><span className="scr-alloc-pct">55%</span></div>
            <div className="scr-alloc-item"><span className="scr-alloc-dot scr-alloc-dot--2" /><span>GPU inference</span><span className="scr-alloc-pct">30%</span></div>
            <div className="scr-alloc-item"><span className="scr-alloc-dot scr-alloc-dot--3" /><span>Network I/O</span><span className="scr-alloc-pct">15%</span></div>
          </div>
        </div>

        <div className="scr-auto-next">
          Next monthly settlement: <strong>May 1, 2026</strong>
        </div>
      </div>
    </div>
  );
}

/* ══ SCREEN 4: Efficiency Report ══ */
function ScreenReport() {
  return (
    <div className="scr scr--light">
      <StatusBar light />
      <div className="scr-nav scr-nav--light">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
        <span className="scr-nav-title" style={{ color: '#111' }}>Efficiency Report</span>
        <div style={{ width: 20 }} />
      </div>
      <div className="scr-report">
        <div className="scr-report-card">
          <p className="scr-report-label">Bot Farm Risk Score</p>
          <p className="scr-report-big scr-report-big--green">0 / 100</p>
          <p className="scr-report-sub">No Sybil activity detected this cycle 🛡️</p>
        </div>
        <div className="scr-report-card">
          <p className="scr-report-label">Wasted inferences (macro abuse)</p>
          <p className="scr-report-big scr-report-big--green">0</p>
          <p className="scr-report-sub">Zero negative-ROI runs in the last 30 days</p>
        </div>
        <div className="scr-report-card">
          <p className="scr-report-label">Annualized savings yield</p>
          <p className="scr-report-big scr-report-big--green">+21.4%</p>
        </div>
        <div className="scr-report-streak">
          <p className="scr-report-streak-label">Monthly claims streak</p>
          <div className="scr-streak-dots">
            {[1, 2, 3, 4, 5].map((d) => (
              <div key={d} className="scr-streak-dot scr-streak-dot--done" />
            ))}
            <div className="scr-streak-dot" />
          </div>
          <p className="scr-report-sub">5 consecutive months claimed ✅</p>
        </div>
      </div>
    </div>
  );
}

/* ── Scroll Reveal ── */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-visible')),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── Animated Number Counter ── */
function AnimNum({ value, suffix = '' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const num = parseFloat(value);
        const start = performance.now();
        const dur = 1200;
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const e = 1 - Math.pow(1 - p, 3);
          setDisplay(Number.isInteger(num) ? Math.round(e * num).toString() : (e * num).toFixed(1));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(entry.target);
      }
    }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{display}{suffix}</span>;
}

/* ════════════════════════════════════════
   APP
════════════════════════════════════════ */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useReveal();

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const submit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setDone(true);
      setEmail('');
      setToast(true);
      setTimeout(() => setToast(false), 4000);
    }
  };

  return (
    <>
      {/* TOAST */}
      <div className={`toast${toast ? ' toast--show' : ''}`}>
        <span className="toast-icon">🌱</span>
        <div>
          <p className="toast-title">See you at Stage 1!</p>
          <p className="toast-sub">Your early-access spot is secured.</p>
        </div>
      </div>

      {/* NAV */}
      <nav className={`topbar${scrolled ? ' topbar--solid' : ''}`}>
        <div className="topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 22, height: 22, borderRadius: 6, background: 'linear-gradient(135deg,#10B981,#059669)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M17 8C8 10 5.9 16.17 3.82 19.09L5.71 21l1-2.3A4.49 4.49 0 008 19c8 0 10-8 10-8s-1 2-8 2 2-6 2-6" /></svg>
            </div>
            <span className="wordmark">Carbon Belt</span>
          </div>
          <button className="topbar-btn" onClick={() => go('waitlist')}>Get Early Access</button>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-text" data-reveal>
            <p className="hero-eyebrow">Sustainable Web 2.5 AI Ecosystem</p>
            <h1 className="hero-h1">
              Every AI prompt<br />has a carbon cost.<br />
              Now it <em>pays you back.</em>
            </h1>
            <p className="hero-desc">
              Carbon Belt measures the real energy your AI agent consumes,<br />
              rewards you for running it efficiently, and mints ESG tokens<br />
              only when you actually save — not just when you run.
            </p>
            <button className="hero-cta" onClick={() => go('waitlist')}>
              Get Early Access
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </button>
            <p className="hero-benefit">
              🌱 Early adopters receive a 2× ESG token multiplier at launch
            </p>
          </div>
          <div className="hero-phone-group" data-reveal>
            <Phone className="phone--hero">
              <ScreenDashboard />
            </Phone>
            <div className="hero-lock-float">
              <div className="scr-lock-card">
                <div className="scr-lock-header">
                  <div className="scr-lock-indicator" />
                  <span className="scr-lock-title">Proof-of-Savings Active</span>
                </div>
                <div className="scr-lock-rules">
                  <div className="scr-lock-rule">
                    <span className="scr-lock-rule-label">Quota</span>
                    <span className="scr-lock-rule-value">6.0 kWh / mo</span>
                  </div>
                  <div className="scr-lock-rule">
                    <span className="scr-lock-rule-label">Saved</span>
                    <span className="scr-lock-rule-value scr-lock-rule-value--green">2.41 kWh</span>
                  </div>
                  <div className="scr-lock-rule">
                    <span className="scr-lock-rule-label">Pending ESG</span>
                    <span className="scr-lock-rule-value">79.3 ESG</span>
                  </div>
                </div>
                <div className="scr-lock-progress">
                  <div className="scr-lock-progress-bar" style={{ width: '62%' }} />
                </div>
                <p className="scr-lock-progress-text">Efficiency target 62%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ NUMBERS ══ */}
      <section className="numbers">
        <div className="numbers-inner">
          {[
            { v: '62', s: '%', l: 'of global AI compute is wasted\non redundant or abusive inference' },
            { v: '4.1', s: '×', l: 'more carbon emitted by cloud LLM\nvs. an equivalent local sLLM' },
            { v: '2.6', s: 'B', l: 'USD projected DePIN energy market\nby 2028 (Messari, 2025)' },
          ].map((n, i) => (
            <div key={i} className="num-block" data-reveal>
              <p className="num-val"><AnimNum value={n.v} suffix={n.s} /></p>
              <p className="num-label">{n.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ PROBLEM ══ */}
      <section className="dark-section">
        <div className="dark-inner" data-reveal>
          <p className="dark-tag">Problem</p>
          <h2 className="dark-h2">
            The AI boom is burning the planet —<br /><em>and no one is accountable.</em>
          </h2>
          <div className="dark-list">
            {[
              'Every ChatGPT query consumes ~10× more energy than a Google search.',
              'Bot farms run millions of agent loops 24/7 — all carbon, zero value.',
              'ESG reporting in tech is still a PR exercise, not a measurable standard.',
              'There is no financial incentive to run AI efficiently. Until now.',
            ].map((t, i) => (
              <div key={i} className="dark-list-item">{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROOF-OF-SAVINGS HIGHLIGHT ══ */}
      <section className="held-section">
        <div className="held-inner">
          <p className="held-tag" data-reveal>Proof-of-Savings</p>
          <h2 className="held-h2" data-reveal>
            What if your sLLM ran lean<br />for just one month?
          </h2>
          <div className="held-grid">
            {[
              {
                ticker: 'GPT-4o',
                name: 'Cloud LLM — heavy',
                from: '6.0 kWh quota',
                to: '6.8 kWh used',
                pct: '−0 ESG',
                path: 'M0,5 L15,8 L30,12 L50,16 L70,22 L90,26 L100,28',
                negative: true,
              },
              {
                ticker: 'Llama3',
                name: 'On-device sLLM',
                from: '6.0 kWh quota',
                to: '3.6 kWh used',
                pct: '+79 ESG',
                path: 'M0,28 L20,22 L40,18 L60,14 L80,9 L100,5',
                negative: false,
              },
              {
                ticker: 'Mixed',
                name: 'Hybrid routing',
                from: '6.0 kWh quota',
                to: '4.1 kWh used',
                pct: '+63 ESG',
                path: 'M0,28 L25,24 L50,20 L70,15 L85,10 L100,7',
                negative: false,
              },
            ].map((s, i) => (
              <div key={s.ticker} className="held-card" data-reveal>
                <div className="held-card-top">
                  <span className="held-ticker">{s.ticker}</span>
                  <span className="held-name">{s.name}</span>
                </div>
                <p className="held-pct" style={{ color: s.negative ? '#ef4444' : '#10B981' }}>{s.pct}</p>
                <div className="held-chart">
                  <svg viewBox="0 0 100 30" preserveAspectRatio="none">
                    <path d={s.path} fill="none" stroke={s.negative ? '#ef4444' : '#10B981'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="100" cy={s.path.split(' ').pop().split(',')[1]} r="3" fill={s.negative ? '#ef4444' : '#10B981'} />
                  </svg>
                </div>
                <div className="held-range">
                  <span>{s.from}</span>
                  <svg width="20" height="10" viewBox="0 0 20 10"><path d="M0 5h16M13 1l4 4-4 4" stroke="#888" strokeWidth="1.5" fill="none" /></svg>
                  <span>{s.to}</span>
                </div>
                <p className="held-period">April 2026 settlement cycle</p>
              </div>
            ))}
          </div>
          <p className="held-footnote" data-reveal>
            Running efficiently is the strategy. <strong>Proof-of-Savings ensures only genuine savers earn.</strong>
          </p>
        </div>
      </section>

      {/* ══ FEATURES (BENTO) ══ */}
      <section className="bento-section">
        <div className="bento-inner">
          <div className="bento-header" data-reveal>
            <p className="bento-tag">Features</p>
            <h2 className="bento-h2">The full stack, explained.</h2>
          </div>

          <div className="bento-row">
            <div className="bento-card bento-card--small" data-reveal>
              <div className="bento-copy">
                <span className="feat-num">01</span>
                <h3 className="feat-title">Carbon Budget Tracking</h3>
                <p className="feat-desc">
                  Your monthly kWh quota is set on-chain. The SDK measures every inference tick — real hardware, real watts.
                </p>
              </div>
              <div className="bento-snippet">
                <div className="scr-auto-card">
                  <div className="scr-auto-row">
                    <div className="scr-auto-icon" style={{ background: 'linear-gradient(135deg,#10B981,#059669)', border: '1px solid #047857' }}>🌍</div>
                    <div style={{ flex: 1 }}>
                      <p className="scr-auto-name">April Budget</p>
                      <p className="scr-auto-info">6.0 kWh · Resets May 1</p>
                    </div>
                    <div className="scr-toggle scr-toggle--on">
                      <div className="scr-toggle-knob" />
                    </div>
                  </div>
                  <div className="scr-auto-schedule">
                    <div className="sch-step sch-step--done" />
                    <div className="sch-line sch-line--done" />
                    <div className="sch-step sch-step--done" />
                    <div className="sch-line sch-line--done" />
                    <div className="sch-step sch-step--active" />
                    <div className="sch-line" />
                    <div className="sch-step" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bento-card bento-card--small" data-reveal>
              <div className="bento-copy">
                <span className="feat-num">02</span>
                <h3 className="feat-title">World ID Sybil Guard</h3>
                <p className="feat-desc">
                  One iris scan. One wallet. One quota. Bot farms earn nothing — their budget drains first.
                </p>
              </div>
              <div className="bento-snippet">
                <div className="scr-report-card" style={{ alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                  <div className="lock-glow-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5"><circle cx="12" cy="8" r="4" /><path d="M12 12c-4.418 0-8 1.79-8 4v1h16v-1c0-2.21-3.582-4-8-4z" /><circle cx="12" cy="8" r="1.5" fill="#10B981" /></svg>
                  </div>
                  <div className="lock-status-bar">
                    <div className="lock-status-fill" style={{ width: '100%' }}></div>
                  </div>
                  <button className="scr-btn" disabled style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', color: '#666', borderRadius: '12px', padding: '12px' }}>
                    Human verified — 1 account only
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bento-row">
            <div className="bento-card bento-card--small" data-reveal>
              <div className="bento-copy">
                <span className="feat-num">03</span>
                <h3 className="feat-title">Zero-Interference SDK</h3>
                <p className="feat-desc">
                  One import. No runtime wrapping. The daemon sniffs CPU/GPU peaks in a fully isolated background thread.
                </p>
              </div>
              <div className="bento-snippet">
                <div className="scr-asset-list">
                  <div className="scr-asset-item">
                    <div className="scr-asset-icon" style={{ background: 'linear-gradient(135deg,#1e3a5f,#2563eb)' }}>⚡</div>
                    <div className="scr-asset-info">
                      <p className="scr-asset-name">CPU Peak Window</p>
                      <p className="scr-asset-desc">Inference daemon</p>
                    </div>
                    <div className="scr-asset-chart">
                      <svg width="40" height="20" viewBox="0 0 40 20"><path d="M0 15 Q10 5, 20 10 T40 2" stroke="#10B981" fill="none" strokeWidth="2" strokeLinecap="round" /></svg>
                    </div>
                    <p className="scr-asset-price">84% util</p>
                  </div>
                  <div className="scr-asset-item">
                    <div className="scr-asset-icon" style={{ background: 'linear-gradient(135deg,#7c3aed,#a78bfa)' }}>🧠</div>
                    <div className="scr-asset-info">
                      <p className="scr-asset-name">GPU Inference</p>
                      <p className="scr-asset-desc">NPU fallback active</p>
                    </div>
                    <div className="scr-asset-chart">
                      <svg width="40" height="20" viewBox="0 0 40 20"><path d="M0 10 Q10 18, 20 8 T40 4" stroke="#10B981" fill="none" strokeWidth="2" strokeLinecap="round" /></svg>
                    </div>
                    <p className="scr-asset-price">61% util</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bento-card bento-card--small" data-reveal>
              <div className="bento-copy">
                <span className="feat-num">04</span>
                <h3 className="feat-title">On-Chain ESG Minting</h3>
                <p className="feat-desc">
                  Hit Claim — your off-chain proof is verified and ESG tokens mint on World Chain in a single transaction.
                </p>
              </div>
              <div className="bento-snippet">
                <div className="scr-noti-card">
                  <div className="scr-noti-icon">🏅</div>
                  <div className="scr-noti-content">
                    <p className="scr-noti-title">Tokens Minted!</p>
                    <p className="scr-noti-desc">79.3 ESG claimed on World Chain · TxHash 0x4a2f…</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══ DIFFERENT ══ */}
      <section className="dark-section">
        <div className="dark-inner" data-reveal>
          <p className="dark-tag">Different</p>
          <h2 className="dark-h2">
            Don't just run more AI.<br /><em>Run it smarter.</em>
          </h2>
          <p className="dark-sub">
            Most Web3 projects reward usage volume — the more you run, the more you earn.<br />
            Carbon Belt flips that model entirely. The less energy you burn per inference,<br />
            the higher your Proof-of-Savings score, and the more ESG tokens you mint.
          </p>
        </div>
      </section>

      {/* ══ TARGET ══ */}
      <section className="target">
        <div className="target-inner">
          <h2 className="target-h2" data-reveal>Built for you if…</h2>
          <div className="target-list">
            {[
              'You run AI agents daily and want every compute cycle to count toward real rewards.',
              'You\'re a developer integrating LLMs and want to meet ESG compliance without code overhead.',
              'You believe green AI infrastructure is the next DePIN frontier — and want in early.',
              'You\'re tired of fake "carbon offset" tokens that aren\'t backed by measurable physics.',
            ].map((t, i) => (
              <div key={i} className="target-row" data-reveal>
                <span className="target-idx">{'0' + (i + 1)}</span>
                <p>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WAITLIST ══ */}
      <section className="waitlist" id="waitlist">
        <div className="wl-inner" data-reveal>
          <h2 className="wl-h2">
            Run lean.<br />Earn green.
          </h2>
          <p className="wl-sub">
            Join the waitlist and be among the first to stake your AI agent's<br />
            energy efficiency into on-chain ESG rewards.
          </p>
          <div className="wl-benefit">
            🌱 Early users receive a <strong>2× multiplier</strong> on their first claim cycle!
          </div>
          {done ? (
            <div className="wl-done">You're on the list. We'll notify you the moment we go live.</div>
          ) : (
            <form className="wl-form" onSubmit={submit}>
              <input type="email" className="wl-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <button type="submit" className="wl-btn">Get Early Access</button>
            </form>
          )}
          <p className="wl-note">No spam. Early access notification only.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-in">
          <span className="footer-logo" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: 16, height: 16, borderRadius: 4, background: 'linear-gradient(135deg,#10B981,#059669)', opacity: 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="#fff"><path d="M17 8C8 10 5.9 16.17 3.82 19.09L5.71 21l1-2.3A4.49 4.49 0 008 19c8 0 10-8 10-8s-1 2-8 2 2-6 2-6" /></svg>
            </div>
            Carbon Belt
          </span>
          <span className="footer-copy">© 2026 Carbon Belt. Report by Jonghyeok Noh.</span>
        </div>
      </footer>
    </>
  );
}
