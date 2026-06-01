import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Star, 
  Zap,
  BarChart3,
  Calendar,
  ChevronDown
} from 'lucide-react';

const DashboardScreen = () => {
  const [timeframe, setTimeframe] = useState('Today');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const metrics = [
    { label: "Complaints Addressed", value: "24", icon: <AlertCircle />, trend: "+12.5%", trendUp: false, detail: "vs last week" },
    { label: "Avg Resolution Time", value: "14m", icon: <Clock />, trend: "-18.2%", trendUp: true, detail: "vs last week" },
    { label: "AI Auto-Resolution", value: "89%", icon: <CheckCircle2 />, trend: "+5.1%", trendUp: true, detail: "vs last week" },
    { label: "Guest Satisfaction", value: "4.8", icon: <Star />, trend: "+0.2", trendUp: true, detail: "out of 5.0" }
  ];

  const barData = [
    { dept: 'Maintenance', val: 85, color: '#D4AF37' },
    { dept: 'Housekeeping', val: 65, color: '#8B5CF6' },
    { dept: 'Front Desk', val: 40, color: '#10B981' },
    { dept: 'F&B', val: 25, color: '#F59E0B' },
    { dept: 'IT Services', val: 15, color: '#64748B' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h2 style={{ fontSize: '2.25rem', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>Operations Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>AI-driven insights and performance metrics for the property.</p>
        </div>
        
        {/* Custom Dropdown */}
        <div style={{ position: 'relative' }}>
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            style={{ 
              background: 'var(--surface-primary)', 
              border: '1px solid var(--border)', 
              color: 'var(--text-primary)',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.95rem',
              fontWeight: 500,
              boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
            }}
          >
            <Calendar size={16} color="var(--text-secondary)" />
            {timeframe}
            <ChevronDown size={16} color="var(--text-secondary)" style={{ marginLeft: '4px', transform: isDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </motion.button>
          
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '0.5rem',
                  background: 'var(--surface-primary)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  width: '180px',
                  zIndex: 10,
                  overflow: 'hidden'
                }}
              >
                {['Today', 'Last 7 Days', 'This Month', 'This Quarter'].map(option => (
                  <button
                    key={option}
                    onClick={() => { setTimeframe(option); setIsDropdownOpen(false); }}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1.2rem',
                      textAlign: 'left',
                      background: timeframe === option ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                      color: timeframe === option ? 'var(--accent-primary)' : 'var(--text-primary)',
                      border: 'none',
                      fontSize: '0.9rem',
                      fontWeight: timeframe === option ? 600 : 400
                    }}
                    onMouseEnter={(e) => { if (timeframe !== option) e.target.style.background = 'rgba(255,255,255,0.05)' }}
                    onMouseLeave={(e) => { if (timeframe !== option) e.target.style.background = 'transparent' }}
                  >
                    {option}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Top Metrics Row */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}
      >
        {metrics.map((m, idx) => (
          <motion.div 
            key={idx} 
            variants={itemVariants} 
            whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}
            className="glass-panel" 
            style={{ 
              padding: '1.75rem', 
              position: 'relative', 
              overflow: 'hidden',
              transition: 'box-shadow 0.3s, transform 0.3s' 
            }}
          >
            {/* Subtle glow behind the icon */}
            <div style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              width: '40px',
              height: '40px',
              background: m.trendUp ? 'var(--success)' : 'var(--critical)',
              filter: 'blur(30px)',
              opacity: 0.15,
              borderRadius: '50%'
            }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.05)', 
                padding: '10px', 
                borderRadius: '10px',
                color: 'var(--text-secondary)'
              }}>
                {React.cloneElement(m.icon, { size: 22 })}
              </div>
              <span style={{ 
                fontSize: '0.85rem', 
                fontWeight: 600,
                color: m.trendUp ? 'var(--success)' : 'var(--critical)',
                display: 'flex', alignItems: 'center', gap: '4px',
                background: m.trendUp ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                padding: '4px 10px', borderRadius: '20px',
                border: `1px solid ${m.trendUp ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`
              }}>
                {m.trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {m.trend}
              </span>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>
              {m.value}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 500 }}>{m.label}</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>{m.detail}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Area */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        
        {/* Left Column: Charts */}
        <motion.div variants={itemVariants} initial="hidden" animate="visible" className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600 }}>
              <BarChart3 size={20} color="var(--accent-primary)" /> Issue Volume by Department
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '12px' }}>
              Auto-categorized by AI
            </span>
          </div>
          
          <div style={{ 
            flex: 1,
            display: 'flex', 
            alignItems: 'flex-end', 
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '2rem',
            borderBottom: '1px solid var(--border)',
            position: 'relative'
          }}>
            {/* Grid Lines */}
            {[0, 25, 50, 75, 100].map(line => (
              <div key={line} style={{ 
                position: 'absolute', 
                bottom: `${line}%`, 
                left: 0, 
                right: 0, 
                borderBottom: '1px dashed rgba(255,255,255,0.05)',
                zIndex: 0
              }}>
                <span style={{ position: 'absolute', left: '-30px', bottom: '-8px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                  {line}
                </span>
              </div>
            ))}

            {/* Custom Premium Bars */}
            {barData.map((col, idx) => (
              <div key={col.dept} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '1rem', zIndex: 1 }}>
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${col.val}%` }}
                  transition={{ duration: 1, delay: 0.2 + (idx * 0.1), type: 'spring', stiffness: 50 }}
                  style={{ 
                    width: '100%', 
                    maxWidth: '50px', 
                    background: `linear-gradient(to top, ${col.color}20, ${col.color})`,
                    borderRadius: '6px 6px 0 0',
                    position: 'relative',
                    cursor: 'pointer',
                    boxShadow: `0 0 20px ${col.color}20`
                  }}
                  whileHover={{ filter: 'brightness(1.2)' }}
                >
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 + (idx * 0.1) }}
                    style={{ 
                      position: 'absolute', 
                      top: '-30px', 
                      left: '50%', 
                      transform: 'translateX(-50%)', 
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      background: 'rgba(11, 16, 32, 0.8)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      border: '1px solid var(--border)'
                    }}
                  >
                    {col.val}
                  </motion.div>
                </motion.div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center', fontWeight: 500 }}>{col.dept}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: AI Insights */}
        <motion.div variants={itemVariants} initial="hidden" animate="visible" className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600 }}>
            <Zap size={20} color="var(--accent-primary)" /> AI Operational Insights
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
            
            {/* Insight Card 1 */}
            <motion.div 
              whileHover={{ x: 4 }}
              style={{ 
                padding: '1.25rem', 
                background: 'linear-gradient(145deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.02) 100%)', 
                border: '1px solid rgba(245, 158, 11, 0.2)',
                borderRadius: '12px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: 'var(--warning)' }} />
              <h4 style={{ color: 'var(--warning)', fontSize: '0.95rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <AlertCircle size={16} /> Maintenance Alert
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                "AC-related complaints increased <strong style={{ color: 'var(--warning)' }}>27%</strong> this week. Recommend proactive maintenance inspection for Floor 5."
              </p>
            </motion.div>
            
            {/* Insight Card 2 */}
            <motion.div 
              whileHover={{ x: 4 }}
              style={{ 
                padding: '1.25rem', 
                background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.02) 100%)', 
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '12px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: 'var(--success)' }} />
              <h4 style={{ color: 'var(--success)', fontSize: '0.95rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <Activity size={16} /> Performance Gain
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                "Housekeeping response times improved by <strong style={{ color: 'var(--success)' }}>4 minutes</strong> on average since AI auto-dispatch was enabled."
              </p>
            </motion.div>

            {/* Insight Card 3 */}
            <motion.div 
              whileHover={{ x: 4 }}
              style={{ 
                padding: '1.25rem', 
                background: 'linear-gradient(145deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.02) 100%)', 
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '12px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: 'var(--accent-primary)' }} />
              <h4 style={{ color: 'var(--accent-primary)', fontSize: '0.95rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <TrendingUp size={16} /> Guest Experience
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                "Positive sentiment in post-stay reviews referencing 'quick issue resolution' is up <strong style={{ color: 'var(--accent-primary)' }}>15%</strong>."
              </p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default DashboardScreen;
