import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Star, Target, TrendingUp, TrendingDown, Activity, Download } from 'lucide-react';

const ExecutiveAnalytics = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const executiveMetrics = [
    { label: 'Revenue Saved (AI Recovery)', value: '$124.5k', icon: <DollarSign />, trend: '+14%', up: true },
    { label: 'Guest Satisfaction (GSS)', value: '4.82', icon: <Star />, trend: '+0.15', up: true },
    { label: 'Op. Efficiency Score', value: '94%', icon: <Activity />, trend: '+5%', up: true },
    { label: 'Escalation Frequency', value: '3.2%', icon: <Target />, trend: '-2.1%', up: true } // Down is good here, so up=true for styling
  ];

  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>Executive Analytics</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Investor-grade property performance and brand reputation tracking.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ background: 'var(--surface-primary)', border: '1px solid var(--border)', color: 'var(--text-primary)', padding: '8px 16px', borderRadius: '6px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={16} /> Export Q2 Report
          </button>
        </div>
      </div>

      {/* Top High-Level Metrics */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
        {executiveMetrics.map((m, idx) => (
          <motion.div key={idx} variants={itemVariants} className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ color: 'var(--text-secondary)' }}>{React.cloneElement(m.icon, { size: 20 })}</div>
              <span style={{ fontSize: '0.85rem', color: m.up ? 'var(--success)' : 'var(--critical)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {m.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {m.trend}
              </span>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>{m.value}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{m.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Complex Chart Area Mock */}
        <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Revenue at Risk vs. AI Recovery Mitigation</h3>
            <select style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', padding: '4px 8px', borderRadius: '4px', outline: 'none' }}>
              <option>Year to Date</option>
              <option>Last 12 Months</option>
            </select>
          </div>
          
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)', position: 'relative' }}>
            {/* Y-Axis Labels */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
              <span>$50k</span>
              <span>$25k</span>
              <span>$0</span>
            </div>
            
            {/* Chart Bars */}
            <div style={{ display: 'flex', flex: 1, justifyContent: 'space-around', alignItems: 'flex-end', marginLeft: '3rem', height: '100%' }}>
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => {
                const riskVal = 40 + Math.random() * 40;
                const recVal = riskVal * (0.6 + Math.random() * 0.3); // Recovery is a portion of risk
                return (
                  <div key={month} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', height: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '100%' }}>
                      {/* Risk Bar */}
                      <motion.div initial={{ height: 0 }} animate={{ height: `${riskVal}%` }} transition={{ delay: idx * 0.1 }} style={{ width: '20px', background: 'var(--critical)', borderRadius: '4px 4px 0 0', opacity: 0.8 }} />
                      {/* Recovery Bar */}
                      <motion.div initial={{ height: 0 }} animate={{ height: `${recVal}%` }} transition={{ delay: idx * 0.1 + 0.2 }} style={{ width: '20px', background: 'var(--success)', borderRadius: '4px 4px 0 0' }} />
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{month}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', justifyContent: 'center', fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ width: '12px', height: '12px', background: 'var(--critical)', borderRadius: '2px' }} /> Potential Revenue at Risk</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ width: '12px', height: '12px', background: 'var(--success)', borderRadius: '2px' }} /> Recovered via AI Workflows</span>
          </div>
        </motion.div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Brand Sentiment Trends</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', background: '#10B981', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>T</div>
                  <span>TripAdvisor</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                  4.9 <span style={{ color: 'var(--success)', fontSize: '0.8rem', display: 'flex', alignItems: 'center' }}><TrendingUp size={14} /></span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', background: '#EA4335', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>G</div>
                  <span>Google Reviews</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                  4.8 <span style={{ color: 'var(--success)', fontSize: '0.8rem', display: 'flex', alignItems: 'center' }}><TrendingUp size={14} /></span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', background: '#FF385C', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>A</div>
                  <span>Airbnb</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                  4.95 <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>-</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default ExecutiveAnalytics;
