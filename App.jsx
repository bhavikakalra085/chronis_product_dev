import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Compass, History, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Pages (will implement next)
import Dashboard from './pages/Dashboard';
import InsightExplorer from './pages/InsightExplorer';
import NarrativeTimeline from './pages/NarrativeTimeline';
import Profile from './pages/Profile';

const Navigation = () => {
  const items = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Compass, label: 'Insights', path: '/insights' },
    { icon: History, label: 'Timeline', path: '/timeline' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="nav-container glass-panel" style={{ padding: '8px', display: 'flex', gap: '8px', justifyContent: 'space-around' }}>
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px 16px',
            borderRadius: '12px',
            textDecoration: 'none',
            color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(0, 242, 255, 0.1)' : 'transparent',
            transition: 'all 0.3s ease',
          })}
        >
          <item.icon size={20} />
          <span className="nav-label" style={{ fontWeight: 500 }}>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

const Header = () => (
  <header style={{ padding: '24px 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <h1 className="text-gradient" style={{ fontSize: '24px', letterSpacing: '-0.5px', fontWeight: 700 }}>CHRONIS</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Behavioral Intelligence</p>
    </div>
    <div className="glass-card" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 10px var(--success)' }}></div>
      Live Analysis
    </div>
  </header>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/insights" element={<InsightExplorer />} />
        <Route path="/timeline" element={<NarrativeTimeline />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', paddingBottom: '100px' }}>
        <Header />
        <main style={{ padding: '0 5%' }}>
          <AnimatedRoutes />
        </main>
        <Navigation />
      </div>
    </Router>
  );
}

export default App;
