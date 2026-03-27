import React from 'react';

const IconShell = ({ className = '', children }) => (
  <div className={`icon-shell ${className}`}>{children}</div>
);

const StoreIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
    <path d="M5 10 6.5 5h11L19 10" />
    <path d="M9 14h6" />
  </svg>
);

const GhostIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7.5 20.5v-2.2c0-.6-.2-1.1-.7-1.4A6.9 6.9 0 0 1 4 11.4C4 7.3 7.6 4 12 4s8 3.3 8 7.4c0 2.2-1 4.1-2.8 5.5-.4.3-.7.8-.7 1.4v2.2l-2.3-1.5-2.2 1.5-2.2-1.5z" />
    <circle cx="9.5" cy="11.2" r="1.1" />
    <circle cx="14.5" cy="11.2" r="1.1" />
    <path d="M10 15.2c.5.6 1.2.9 2 .9s1.5-.3 2-.9" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M16 21v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1" />
    <circle cx="10" cy="8" r="3.5" />
  </svg>
);

const ShieldAlertIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3 5 6v6c0 4.55 2.9 7.95 7 9 4.1-1.05 7-4.45 7-9V6z" />
    <path d="M12 8v4" />
    <circle cx="12" cy="16.25" r="0.9" />
  </svg>
);

const DollarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3v18" />
    <path d="M16 7.5c0-1.93-1.79-3.5-4-3.5s-4 1.57-4 3.5 1.79 3.5 4 3.5 4 1.57 4 3.5-1.79 3.5-4 3.5-4-1.57-4-3.5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const NodeCard = ({ node, title, subtitle, theme, icon }) => (
  <div className={`node-card node-card-${theme}`}>
    <div className={`node-card__glow node-card__glow-${theme}`} />
    <IconShell className={`icon-shell-${theme}`}>{icon}</IconShell>
    <div className="node-copy">
      <div className={`node-label node-label-${theme}`}>{node}</div>
      <h3>{title}</h3>
      <p>{subtitle}</p>
    </div>
  </div>
);

const App = () => {
  return (
    <div className="page-shell">
      <main className="diagram-frame">
        <div className="diagram-grid" />
        <div className="ambient ambient-top" />
        <div className="ambient ambient-left" />
        <div className="ambient ambient-right" />

        <header className="hero-heading">
          <IconShell className="icon-shell-header">
            <ShieldAlertIcon />
          </IconShell>
          <div>
            <h1>網購三角詐騙架構</h1>
            <p>Triangular Fraud Topology</p>
          </div>
        </header>

        <svg className="flow-canvas" viewBox="0 0 1100 688" aria-hidden="true">
          <defs>
            <linearGradient id="grad-red" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(244, 63, 94, 0)" />
              <stop offset="80%" stopColor="rgba(244, 63, 94, 1)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 1)" />
            </linearGradient>
            <linearGradient id="grad-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
              <stop offset="80%" stopColor="rgba(34, 211, 238, 1)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 1)" />
            </linearGradient>
            <linearGradient id="grad-emerald" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(52, 211, 153, 0)" />
              <stop offset="80%" stopColor="rgba(52, 211, 153, 1)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 1)" />
            </linearGradient>
            <marker id="arrow-red" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="7.5" markerHeight="7.5" orient="auto">
              <path d="M 0 2 L 10 6 L 0 10 z" fill="#f43f5e" />
            </marker>
            <marker id="arrow-cyan" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="7.5" markerHeight="7.5" orient="auto">
              <path d="M 0 2 L 10 6 L 0 10 z" fill="#22d3ee" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="7.5" markerHeight="7.5" orient="auto">
              <path d="M 0 2 L 10 6 L 0 10 z" fill="#34d399" />
            </marker>
          </defs>

          <path d="M 280 480 C 280 300, 380 280, 440 180" className="base-line base-line-red" markerEnd="url(#arrow-red)" />
          <path d="M 280 480 C 280 300, 380 280, 440 180" className="glow-line glow-line-red" />

          <path d="M 480 180 C 420 340, 380 440, 350 480" className="base-line base-line-cyan" markerEnd="url(#arrow-cyan)" />
          <path d="M 480 180 C 420 340, 380 440, 350 480" className="glow-line glow-line-cyan" />

          <path d="M 420 530 C 500 600, 600 600, 685 530" className="base-line base-line-red" markerEnd="url(#arrow-red)" />
          <path d="M 420 530 C 500 600, 600 600, 685 530" className="glow-line glow-line-red delayed-red" />

          <path d="M 820 480 C 820 300, 720 280, 660 180" className="base-line base-line-emerald" markerEnd="url(#arrow-emerald)" />
          <path d="M 820 480 C 820 300, 720 280, 660 180" className="glow-line glow-line-emerald delayed-emerald" />
        </svg>

        <section className="node node-seller">
          <NodeCard
            node="NODE A"
            title="正當賣家"
            subtitle="小明精品專賣店"
            theme="cyan"
            icon={<StoreIcon />}
          />
        </section>

        <section className="node node-scammer">
          <NodeCard
            node="NODE X"
            title="詐騙集團"
            subtitle="假冒小明精品身分"
            theme="rose"
            icon={<GhostIcon />}
          />
        </section>

        <section className="node node-buyer">
          <NodeCard
            node="NODE B"
            title="無辜買家"
            subtitle="一般網購消費者"
            theme="emerald"
            icon={<UserIcon />}
          />
        </section>

        <aside className="popover step-one">
          <div className="popover-header">
            <span className="badge badge-rose">1</span>
            <span className="popover-title popover-title-rose">獲取真實帳號</span>
          </div>
          <p>
            詐騙集團先向正當賣家
            <strong>下標商品</strong>
            ，取得其真實的銀行匯款帳戶。
          </p>
        </aside>

        <aside className="popover step-four">
          <div className="popover-header">
            <span className="badge badge-cyan">4</span>
            <span className="popover-title popover-title-cyan">騙取實體商品</span>
          </div>
          <p>
            確認款項入帳後，指示賣家將商品
            <strong>寄至詐騙集團</strong>
            手中。
          </p>
        </aside>

        <aside className="popover pill-popover">
          <div className="pill-item">
            <span className="badge badge-rose">2</span>
            <span>假冒身分刊登誘人商品</span>
          </div>
          <ArrowRightIcon />
          <div className="pill-item">
            <span className="badge badge-rose">3</span>
            <span>誘騙買家匯款至真帳號</span>
          </div>
        </aside>

        <aside className="popover step-three">
          <div className="popover-header">
            <span className="badge badge-emerald icon-badge">
              <DollarIcon />
            </span>
            <span className="popover-title popover-title-emerald">無辜支付款項</span>
          </div>
          <p>
            買家信以為真，將金錢
            <strong>匯入正當賣家</strong>
            的真實帳戶中。
          </p>
        </aside>

        <aside className="legend">
          <div className="legend-item">
            <span>惡意行為路徑</span>
            <div className="legend-line legend-line-rose">
              <div className="legend-star" />
            </div>
          </div>
          <div className="legend-item">
            <span>受害者金流路徑</span>
            <div className="legend-line legend-line-emerald">
              <div className="legend-star" />
            </div>
          </div>
          <div className="legend-item">
            <span>實體商品路徑</span>
            <div className="legend-line legend-line-cyan">
              <div className="legend-star reverse" />
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default App;
