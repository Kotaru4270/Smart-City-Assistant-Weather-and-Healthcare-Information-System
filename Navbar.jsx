*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --font-display: 'Sora', sans-serif;
  --font-body:    'DM Sans', sans-serif;

  /* Core palette */
  --ink:        #0d1117;
  --ink-2:      #1c2433;
  --ink-3:      #2d3748;
  --muted:      #64748b;
  --subtle:     #94a3b8;
  --border:     #e2e8f0;
  --border-2:   #f1f5f9;
  --surface:    #ffffff;
  --bg:         #f8fafc;
  --bg-2:       #f1f5f9;

  /* Brand */
  --blue:       #2563eb;
  --blue-dark:  #1d4ed8;
  --blue-light: #eff6ff;
  --blue-mid:   #dbeafe;
  --red:        #dc2626;
  --red-light:  #fef2f2;
  --green:      #16a34a;
  --green-light:#f0fdf4;
  --amber:      #d97706;
  --amber-light:#fffbeb;

  /* Semantic */
  --weather-from: #1e3a8a;
  --weather-to:   #4f46e5;
  --health-from:  #7f1d1d;
  --health-to:    #dc2626;
  --admin-from:   #1e293b;
  --admin-to:     #334155;

  --radius-sm:  6px;
  --radius:     12px;
  --radius-lg:  20px;
  --shadow-sm:  0 1px 2px rgba(0,0,0,.06), 0 1px 3px rgba(0,0,0,.08);
  --shadow:     0 4px 6px -1px rgba(0,0,0,.07), 0 2px 4px -1px rgba(0,0,0,.05);
  --shadow-md:  0 10px 15px -3px rgba(0,0,0,.08), 0 4px 6px -2px rgba(0,0,0,.04);
  --shadow-lg:  0 20px 25px -5px rgba(0,0,0,.1), 0 10px 10px -5px rgba(0,0,0,.04);
  --nav-h:      64px;
}

html { scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--ink);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 { font-family: var(--font-display); font-weight: 600; line-height: 1.25; }

a { text-decoration: none; color: inherit; }

input, select, button { font-family: var(--font-body); }

/* ── Scrollbar ── */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--subtle); }

/* ── Animations ── */
@keyframes fadeUp   { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
@keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
@keyframes spin     { to   { transform: rotate(360deg); } }
@keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.4} }
@keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
@keyframes shimmer  { 0%{background-position:-200% 0} 100%{background-position:200% 0} }

.animate-fadeUp   { animation: fadeUp   .4s ease both; }
.animate-fadeIn   { animation: fadeIn   .3s ease both; }
.animate-spin     { animation: spin     .7s linear infinite; }
.animate-float    { animation: float    3s  ease-in-out infinite; }

/* Staggered children */
.stagger > *:nth-child(1)  { animation-delay: .05s; }
.stagger > *:nth-child(2)  { animation-delay: .10s; }
.stagger > *:nth-child(3)  { animation-delay: .15s; }
.stagger > *:nth-child(4)  { animation-delay: .20s; }
.stagger > *:nth-child(5)  { animation-delay: .25s; }
.stagger > *:nth-child(6)  { animation-delay: .30s; }

/* ── Layout helpers ── */
.container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
.page      { padding: 36px 0 60px; }

/* ── Card ── */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.card-header {
  padding: 18px 24px;
  border-bottom: 1px solid var(--border-2);
  display: flex; align-items: center; gap: 10px;
  font-family: var(--font-display); font-weight: 600; font-size: .95rem;
}
.card-body { padding: 24px; }

/* ── Btn ── */
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 22px; border-radius: var(--radius-sm);
  font-family: var(--font-display); font-weight: 600; font-size: .875rem;
  cursor: pointer; border: none; transition: all .18s; white-space: nowrap;
  line-height: 1;
}
.btn:disabled { opacity:.5; cursor:not-allowed; }
.btn-primary   { background: var(--blue);  color:#fff; }
.btn-primary:hover:not(:disabled)   { background: var(--blue-dark); transform:translateY(-1px); box-shadow:var(--shadow); }
.btn-danger    { background: var(--red);   color:#fff; }
.btn-danger:hover:not(:disabled)    { background:#b91c1c; transform:translateY(-1px); box-shadow:var(--shadow); }
.btn-ghost     { background: transparent; color:var(--muted); border:1px solid var(--border); }
.btn-ghost:hover:not(:disabled)     { background:var(--bg-2); color:var(--ink); }
.btn-sm        { padding: 7px 14px; font-size:.8rem; }
.btn-full      { width: 100%; justify-content: center; }

/* ── Input ── */
.input {
  width: 100%; padding: 11px 16px;
  border: 1.5px solid var(--border); border-radius: var(--radius-sm);
  font-family: var(--font-body); font-size: .95rem; background: var(--surface);
  color: var(--ink); outline: none; transition: border-color .18s, box-shadow .18s;
}
.input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(37,99,235,.1); }
.input::placeholder { color: var(--subtle); }

/* ── Badge ── */
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 10px; border-radius: 20px; font-size: .73rem; font-weight: 600;
}
.badge-blue   { background: var(--blue-mid);   color: var(--blue-dark); }
.badge-green  { background: #dcfce7;            color: #166534; }
.badge-red    { background: #fee2e2;            color: #991b1b; }
.badge-amber  { background: var(--amber-light); color: #92400e; }
.badge-gray   { background: var(--bg-2);        color: var(--muted); }

/* ── Spinner / States ── */
.spinner {
  width: 36px; height: 36px; border: 3px solid var(--border);
  border-top-color: var(--blue); border-radius: 50%;
  animation: spin .7s linear infinite;
}
.loading-state {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 16px; padding: 64px 24px; color: var(--muted);
}
.error-state {
  background: var(--red-light); border: 1px solid #fecaca;
  border-radius: var(--radius); padding: 20px 24px; color: var(--red);
  display: flex; align-items: flex-start; gap: 12px; margin: 20px 0;
}
.empty-state {
  text-align: center; padding: 64px 24px; color: var(--muted);
}
.empty-state .empty-icon { font-size: 3rem; margin-bottom: 16px; display: block; }

/* ── Skeleton shimmer ── */
.skeleton {
  background: linear-gradient(90deg, var(--border-2) 25%, var(--border) 50%, var(--border-2) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 6px;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .container { padding: 0 16px; }
  .hide-mobile { display: none !important; }
}
