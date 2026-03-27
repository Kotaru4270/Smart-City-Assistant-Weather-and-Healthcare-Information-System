import { NavLink } from 'react-router-dom';

const links = [
  { to: '/',           label: 'Home',       icon: '🏠' },
  { to: '/dashboard',  label: 'Dashboard',  icon: '📊' },
  { to: '/weather',    label: 'Weather',    icon: '🌤️' },
  { to: '/healthcare', label: 'Healthcare', icon: '🏥' },
  { to: '/admin',      label: 'Admin',      icon: '⚙️' },
];

export default function Navbar() {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 200,
      background: '#0d1117',
      height: '64px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 28px',
      borderBottom: '1px solid #1c2433',
      boxShadow: '0 2px 16px rgba(0,0,0,.3)',
    }}>
      <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', textDecoration: 'none' }}>
        <span style={{ fontSize: '1.4rem' }}>🏙️</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-.01em' }}>
          Smart City Assistant
        </span>
      </NavLink>

      <div style={{ display: 'flex', gap: 2 }}>
        {links.map(({ to, label, icon }) => (
          <NavLink key={to} to={to} end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', borderRadius: 8,
              fontSize: '.85rem', fontWeight: 500,
              color: isActive ? '#60a5fa' : '#94a3b8',
              background: isActive ? 'rgba(96,165,250,.1)' : 'transparent',
              transition: 'all .18s', textDecoration: 'none',
            })}>
            <span>{icon}</span>
            <span className="hide-mobile">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
