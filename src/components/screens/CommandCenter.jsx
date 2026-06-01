import React from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Clock, Users, Zap, Search, ShieldAlert, ArrowRight } from 'lucide-react';

const CommandCenter = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>AI Command Center</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Live operations overview across the property.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--success)', background: 'rgba(16,185,129,0.1)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(16,185,129,0.2)' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 10px var(--success)' }} />
            System Live
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Last updated: Just now</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        
        {/* Main Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Quick Stats */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {[
              { label: 'Active Issues', value: '12', icon: <Activity size={18} />, color: '#3B82F6' },
              { label: 'Critical Escalations', value: '3', icon: <AlertTriangle size={18} />, color: 'var(--critical)' },
              { label: 'Avg Resolution', value: '18m', icon: <Clock size={18} />, color: 'var(--success)' },
              { label: 'At-Risk Guests', value: '5', icon: <Users size={18} />, color: 'var(--warning)' }
            ].map((stat, idx) => (
              <motion.div key={idx} variants={itemVariants} className="glass-panel" style={{ padding: '1.25rem', borderLeft: `3px solid ${stat.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 700 }}>{stat.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Critical Cases Queue */}
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShieldAlert size={20} color="var(--critical)" /> Urgent AI Escalations
              </h3>
              <button style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                View All <ArrowRight size={14} />
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { room: '714', issue: 'Complete AC Failure', guest: 'Mr. Thompson', status: 'VIP', time: '12m ago' },
                { room: '302', issue: 'Flooded Bathroom', guest: 'Ms. Davis', status: 'Loyalty Member', time: '8m ago' }
              ].map((caseItem, idx) => (
                <div key={idx} style={{ 
                  background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', 
                  borderRadius: '8px', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--critical)' }}>{caseItem.room}</div>
                    <div>
                      <div style={{ fontWeight: 600, marginBottom: '2px' }}>{caseItem.issue}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{caseItem.guest} • <span style={{ color: 'var(--accent-primary)' }}>{caseItem.status}</span></div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {caseItem.time}</div>
                    <button style={{ background: 'var(--surface-primary)', border: '1px solid var(--border)', padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem' }}>Review</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Sidebar: AI Daily Briefing */}
        <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1.5rem', background: 'rgba(212, 175, 55, 0.05)', borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)' }}>
              <Zap size={18} /> AI Daily Briefing
            </h3>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Generated at 06:00 AM</div>
          </div>
          
          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.9rem', lineHeight: 1.6, flex: 1, overflowY: 'auto' }}>
            <p>Good Morning. Here is your operational overview from yesterday's activity.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'var(--surface-secondary)', padding: '1rem', borderRadius: '8px' }}>
              <div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Total Complaints</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>38</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Resolved</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--success)' }}>31</div>
              </div>
            </div>

            <div>
              <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Key Insights:</strong>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>Highest volume issue: <span style={{ color: 'var(--text-primary)' }}>Housekeeping Delays</span></li>
                <li>Most affected area: <span style={{ color: 'var(--text-primary)' }}>Floor 5 (West Wing)</span></li>
              </ul>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '2px solid var(--accent-primary)' }}>
              <strong style={{ display: 'block', marginBottom: '8px' }}>AI Recommendation:</strong>
              <span style={{ color: 'var(--text-secondary)' }}>Increase evening housekeeping allocation by 20% on Floor 5 to preempt expected turn-down service bottlenecks today.</span>
            </div>
            
            <button style={{ marginTop: 'auto', background: 'var(--text-primary)', color: 'var(--bg-primary)', padding: '10px', borderRadius: '6px', fontWeight: 600, width: '100%' }}>
              Acknowledge Briefing
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CommandCenter;
