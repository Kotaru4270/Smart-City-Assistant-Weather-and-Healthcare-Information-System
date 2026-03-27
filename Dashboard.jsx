// ── SearchBar ──────────────────────────────────────────────────
export function SearchBar({ value, onChange, onSearch, placeholder, accentColor = 'var(--blue)', loading }) {
  return (
    <div style={{
      display: 'flex', gap: 0,
      background: 'var(--surface)', border: '1.5px solid var(--border)',
      borderRadius: 10, overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)', marginBottom: 32,
      transition: 'box-shadow .2s',
    }}
      onFocusCapture={e => e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37,99,235,.12)'}
      onBlurCapture={e => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
    >
      <input
        className="input"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && onSearch()}
        placeholder={placeholder}
        style={{ border: 'none', borderRadius: 0, boxShadow: 'none', flex: 1 }}
      />
      <button
        className="btn"
        onClick={onSearch}
        disabled={loading}
        style={{ background: accentColor, color: '#fff', borderRadius: '0 8px 8px 0', padding: '0 24px', gap: 8 }}
      >
        {loading ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : '🔍'}
        {loading ? 'Searching…' : 'Search'}
      </button>
    </div>
  );
}

// ── PageHeader ──────────────────────────────────────────────────
export function PageHeader({ icon, title, subtitle }) {
  return (
    <div style={{ marginBottom: 28 }} className="animate-fadeUp">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
        <span style={{ fontSize: '2rem' }}>{icon}</span>
        <h1 style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)' }}>{title}</h1>
      </div>
      {subtitle && <p style={{ color: 'var(--muted)', fontSize: '.92rem', marginLeft: 4 }}>{subtitle}</p>}
    </div>
  );
}

// ── LoadingState ────────────────────────────────────────────────
export function LoadingState({ message = 'Loading data…' }) {
  return (
    <div className="loading-state animate-fadeIn">
      <div className="spinner" />
      <p style={{ fontSize: '.9rem' }}>{message}</p>
    </div>
  );
}

// ── ErrorState ──────────────────────────────────────────────────
export function ErrorState({ message }) {
  return (
    <div className="error-state animate-fadeIn">
      <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>⚠️</span>
      <div>
        <strong style={{ display: 'block', marginBottom: 4 }}>Something went wrong</strong>
        <span style={{ fontSize: '.875rem' }}>{message}</span>
      </div>
    </div>
  );
}

// ── StatCard ────────────────────────────────────────────────────
export function StatCard({ icon, label, value, color = 'var(--blue)' }) {
  return (
    <div className="card animate-fadeUp" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.6rem', flexShrink: 0,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--muted)', marginBottom: 4 }}>{label}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.5rem', color: 'var(--ink)' }}>{value}</div>
      </div>
    </div>
  );
}
