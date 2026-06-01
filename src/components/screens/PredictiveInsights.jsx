import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, ThermometerSnowflake, Droplets, Zap, ShieldAlert, BarChart3, TrendingUp, AlertTriangle, Clock } from 'lucide-react';

const PredictiveInsights = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const predictions = [
    { 
      system: 'HVAC Unit 4 (West Wing)', 
      probability: '87%', 
      timeline: 'Next 48 Hours', 
      impact: 'Critical', 
      icon: <ThermometerSnowflake size={24} color="var(--critical)" />, 
      action: 'Schedule preventive maintenance before guest check-in at 3PM.' 
    },
    { 
      system: 'Main Water Boiler B', 
      probability: '62%', 
      timeline: 'Next 7 Days', 
      impact: 'High', 
      icon: <Droplets size={24} color="var(--warning)" />, 
      action: 'Inspect pressure valve anomaly detected by IoT sensors.' 
    },
    { 
      system: 'Floor 3 WiFi Access Point', 
      probability: '94%', 
      timeline: 'Imminent', 
      impact: 'Medium', 
      icon: <Zap size={24} color="var(--accent-primary)" />, 
      action: 'Auto-restart scheduled for 2:00 AM.' 
    }
  ];

  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>Predictive Insights</h1>
          <p style={{ color: 'var(--text-secondary)' }}>IoT integration and AI forecasting for preventative maintenance.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ background: 'var(--accent-primary)', color: 'var(--bg-primary)', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={16} /> Generate Forecast Report
          </button>
        </div>
      </div>

      <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Left Column: Predictive Maintenance Alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={20} color="var(--critical)" /> Critical Infrastructure Risks
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {predictions.map((pred, idx) => (
                <div key={idx} style={{ 
                  background: 'var(--surface-secondary)', 
                  border: '1px solid var(--border)', 
                  borderRadius: '12px', 
                  padding: '1.5rem',
                  display: 'flex',
                  gap: '1.5rem',
                  alignItems: 'center'
                }}>
                  <div style={{ 
                    width: '50px', height: '50px', borderRadius: '12px', 
                    background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {pred.icon}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{pred.system}</h4>
                      <span style={{ fontSize: '0.85rem', color: pred.impact === 'Critical' ? 'var(--critical)' : pred.impact === 'High' ? 'var(--warning)' : 'var(--text-secondary)' }}>
                        Impact: {pred.impact}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <AlertTriangle size={14} /> Probability: <strong style={{ color: 'var(--text-primary)' }}>{pred.probability}</strong>
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={14} /> Est. Failure: <strong style={{ color: 'var(--text-primary)' }}>{pred.timeline}</strong>
                      </span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', background: 'rgba(212, 175, 55, 0.05)', padding: '8px 12px', borderRadius: '6px', borderLeft: '2px solid var(--accent-primary)' }}>
                      <strong>AI Action:</strong> {pred.action}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Operational Heatmap Mock */}
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', minHeight: '300px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Property Issue Heatmap</h3>
            <div style={{ width: '100%', height: '200px', background: 'var(--surface-secondary)', borderRadius: '8px', border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '20%', left: '30%', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(239,68,68,0.4) 0%, transparent 70%)' }} />
              <div style={{ position: 'absolute', top: '50%', left: '70%', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(245,158,11,0.3) 0%, transparent 70%)' }} />
              <div style={{ position: 'absolute', top: '10%', left: '80%', width: '80px', height: '80px', background: 'radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)' }} />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>West Wing (Floor 4-6) showing elevated risk.</div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Trend Analysis */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} color="var(--accent-primary)" /> Forecasted Complaint Trends
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '8px' }}>
                  <span>HVAC Issues</span>
                  <span style={{ color: 'var(--critical)' }}>+45% Expected</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'var(--surface-secondary)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '85%', height: '100%', background: 'var(--critical)' }} />
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Due to upcoming heatwave (95°F projected).</div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '8px' }}>
                  <span>Housekeeping Delays</span>
                  <span style={{ color: 'var(--warning)' }}>+15% Expected</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'var(--surface-secondary)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '60%', height: '100%', background: 'var(--warning)' }} />
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>100% occupancy next weekend.</div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '8px' }}>
                  <span>F&B Complaints</span>
                  <span style={{ color: 'var(--success)' }}>-10% Expected</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'var(--surface-secondary)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '30%', height: '100%', background: 'var(--success)' }} />
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>New menu implementation stabilized.</div>
              </div>
            </div>
          </motion.div>
        </div>

      </motion.div>
    </div>
  );
};

export default PredictiveInsights;
