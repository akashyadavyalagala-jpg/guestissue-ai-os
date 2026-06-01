import React from 'react';
import { motion } from 'framer-motion';
import { 
  Hotel, 
  LayoutDashboard, 
  BrainCircuit, 
  CheckSquare, 
  HeartHandshake, 
  LineChart, 
  BarChart4, 
  MessageSquare,
  Settings,
  Bell,
  Search
} from 'lucide-react';

const navItems = [
  { id: 'command_center', label: 'Command Center', icon: <LayoutDashboard size={18} /> },
  { id: 'intelligence', label: 'Complaint Intelligence', icon: <BrainCircuit size={18} /> },
  { id: 'tasks', label: 'Task Operations', icon: <CheckSquare size={18} /> },
  { id: 'recovery', label: 'Guest Recovery Center', icon: <HeartHandshake size={18} /> },
  { id: 'insights', label: 'Predictive Insights', icon: <LineChart size={18} /> },
  { id: 'analytics', label: 'Executive Analytics', icon: <BarChart4 size={18} /> },
  { id: 'copilot', label: 'AI Copilot', icon: <MessageSquare size={18} /> }
];

const PremiumLayout = ({ children, currentModule, setCurrentModule }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      
      {/* Sidebar */}
      <aside style={{
        width: '280px',
        backgroundColor: 'var(--surface-primary)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        zIndex: 50
      }}>
        {/* Brand Header */}
        <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--accent-primary) 0%, #FDE08B 100%)',
            padding: '8px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)'
          }}>
            <Hotel size={20} color="#0B1020" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              GuestIssue <span style={{ color: 'var(--text-secondary)' }}>OS</span>
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              The Ritz-Carlton
            </span>
          </div>
        </div>

        {/* Global Search */}
        <div style={{ padding: '1.25rem 1rem 0.5rem 1rem' }}>
          <div style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)',
            padding: '8px 12px', borderRadius: '6px', color: 'var(--text-secondary)'
          }}>
            <Search size={14} />
            <span style={{ fontSize: '0.85rem' }}>Search AI Database...</span>
            <span style={{ marginLeft: 'auto', fontSize: '0.7rem', background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px' }}>Ctrl K</span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', paddingLeft: '12px' }}>
            Modules
          </div>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentModule(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                color: currentModule === item.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: currentModule === item.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                border: `1px solid ${currentModule === item.id ? 'rgba(255,255,255,0.1)' : 'transparent'}`,
                textAlign: 'left',
                fontSize: '0.95rem',
                fontWeight: currentModule === item.id ? 500 : 400,
                transition: 'all 0.2s',
                boxShadow: currentModule === item.id ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (currentModule !== item.id) e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
              }}
              onMouseLeave={(e) => {
                if (currentModule !== item.id) e.currentTarget.style.background = 'transparent';
              }}
            >
              <div style={{ color: currentModule === item.id ? 'var(--accent-primary)' : 'inherit' }}>
                {item.icon}
              </div>
              {item.label}
              {item.id === 'copilot' && (
                <span style={{ marginLeft: 'auto', background: 'var(--accent-primary)', color: 'var(--bg-primary)', fontSize: '0.65rem', padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>
                  AI
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(to top right, #3B82F6, #8B5CF6)' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Elena Rostova</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>General Manager</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Bell size={16} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
            <Settings size={16} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ marginLeft: '280px', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        
        {/* Top subtle gradient glow */}
        <div style={{ position: 'fixed', top: 0, left: '280px', right: 0, height: '200px', background: 'radial-gradient(ellipse at 50% -20%, rgba(212, 175, 55, 0.05), transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

        <motion.div
          key={currentModule}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}
        >
          {children}
        </motion.div>
      </main>

    </div>
  );
};

export default PremiumLayout;
