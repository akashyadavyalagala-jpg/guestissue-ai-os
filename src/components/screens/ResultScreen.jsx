import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, CheckSquare, Clock, AlertTriangle, ShieldCheck, User } from 'lucide-react';

const ResultScreen = ({ complaintData, onViewTasks, onViewDashboard }) => {
  // Mock processed data based on the typical example
  const data = {
    summary: "Guest reported AC not cooling properly making room extremely hot, and requested fresh towels twice with no delivery.",
    room: "508",
    priority: "High",
    confidence: 96,
    departments: ["Maintenance", "Housekeeping"],
    resolutionTime: "15-30 mins",
    escalationRisk: "High (Multiple failed requests)",
    actions: [
      "Dispatch maintenance to inspect/fix AC in Room 508",
      "Expedite delivery of 2 fresh towels to Room 508",
      "Follow up call in 45 mins to ensure comfort"
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem' }}>Analysis Results</h2>
          <p style={{ color: 'var(--text-secondary)' }}>AI has successfully structured the guest complaint.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onViewDashboard}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              background: 'var(--surface-secondary)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 500
            }}
          >
            <LayoutDashboard size={18} />
            View Dashboard
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onViewTasks}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              background: 'var(--accent-primary)',
              color: 'var(--bg-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 600
            }}
          >
            <CheckSquare size={18} />
            Generate Tasks
          </motion.button>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <LayoutDashboard size={20} /> Complaint Summary
              </h3>
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '6px', 
                background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)',
                padding: '4px 12px', borderRadius: '16px', fontSize: '0.875rem', fontWeight: 600
              }}>
                <ShieldCheck size={16} />
                {data.confidence}% Confidence
              </div>
            </div>
            <p style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>"{data.summary}"</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Room Number</h4>
              <div style={{ fontSize: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={24} color="var(--accent-primary)" /> {data.room}
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Priority Level</h4>
              <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--critical)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={24} /> {data.priority}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Assigned Departments</h4>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                {data.departments.map(dept => (
                  <span key={dept} style={{
                    background: 'var(--surface-secondary)',
                    border: '1px solid var(--border)',
                    padding: '4px 12px',
                    borderRadius: '16px',
                    fontSize: '0.9rem'
                  }}>{dept}</span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Est. Resolution Time</h4>
              <div style={{ fontSize: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={24} color="var(--warning)" /> {data.resolutionTime}
              </div>
            </motion.div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckSquare size={20} color="var(--accent-primary)" /> Recommended Actions
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.actions.map((action, idx) => (
                <div key={idx} style={{
                  background: 'var(--surface-secondary)',
                  border: '1px solid var(--border)',
                  padding: '1rem',
                  borderRadius: '8px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start'
                }}>
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%',
                    background: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.8rem', fontWeight: 600, flexShrink: 0
                  }}>{idx + 1}</div>
                  <span style={{ fontSize: '0.95rem', lineHeight: 1.4 }}>{action}</span>
                </div>
              ))}
            </div>
            
            <div style={{
              marginTop: '2rem',
              padding: '1rem',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '8px'
            }}>
              <h4 style={{ color: 'var(--critical)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Escalation Risk</h4>
              <p style={{ fontSize: '0.95rem' }}>{data.escalationRisk}</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultScreen;
