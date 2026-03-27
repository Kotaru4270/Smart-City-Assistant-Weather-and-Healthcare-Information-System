import { Routes, Route } from 'react-router-dom';
import Navbar    from './components/Navbar';
import Footer    from './components/Footer';
import Home      from './pages/Home';
import Weather   from './pages/Weather';
import Healthcare from './pages/Healthcare';
import Dashboard from './pages/Dashboard';
import Admin     from './pages/Admin';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/weather"    element={<Weather />} />
          <Route path="/healthcare" element={<Healthcare />} />
          <Route path="/dashboard"  element={<Dashboard />} />
          <Route path="/admin"      element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
