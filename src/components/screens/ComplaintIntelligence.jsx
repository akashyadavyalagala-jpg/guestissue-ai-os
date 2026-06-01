import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Upload, MessageSquare, TrendingDown, AlertTriangle, ShieldAlert, HeartHandshake, CheckCircle2 } from 'lucide-react';

const ComplaintIntelligence = () => {
  const [complaintText, setComplaintText] = useState("Hi, I am staying in room 508. The air conditioner isn't cooling properly and the room is extremely hot. I also requested fresh towels twice but nobody has delivered them yet.");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setHasResults(false);
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasResults(true);
    }, 2500);
  };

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
      
      <div>
        <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>Complaint Intelligence</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Deep AI analysis, sentiment scoring, and risk prediction.</p>
      </div>

      {!hasResults && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            {['Text Input', 'Audio Upload', 'PMS Integration'].map((tab, i) => (
              <button key={tab} style={{ padding: '8px 16px', color: i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)', background: i === 0 ? 'rgba(255,255,255,0.05)' : 'transparent', borderRadius: '6px', fontWeight: 500 }}>
                {tab}
              </button>
            ))}
          </div>
          <textarea
            value={complaintText}
            onChange={(e) => setComplaintText(e.target.value)}
            style={{ width: '100%', minHeight: '150px', background: 'var(--surface-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem', color: 'var(--text-primary)', fontSize: '1.05rem', resize: 'vertical' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BrainCircuit size={16} /> Powered by GuestIssue AI v3
            </span>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              style={{ background: 'var(--accent-primary)', color: 'var(--bg-primary)', padding: '10px 24px', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              {isAnalyzing ? 'Analyzing Data...' : 'Run Deep Analysis'}
            </button>
          </div>
        </motion.div>
      )}

      {isAnalyzing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          <div style={{ width: '60px', height: '60px', border: '3px solid rgba(212, 175, 55, 0.2)', borderTopColor: 'var(--accent-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          <div style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>Extracting Entities & Predicting Risk...</div>
        </motion.div>
      )}

      {hasResults && (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          
          {/* Left Column: Intelligence Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Executive Summary</h3>
                <span style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)', padding: '2px 10px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 }}>98% Confidence</span>
              </div>
              <p style={{ fontSize: '1.25rem', lineHeight: 1.6, fontWeight: 500 }}>
                Guest in <strong style={{ color: 'var(--accent-primary)' }}>Room 508</strong> is experiencing <strong style={{ color: 'var(--critical)' }}>severe discomfort</strong> due to an AC failure and is frustrated by <strong style={{ color: 'var(--warning)' }}>repeatedly ignored</strong> requests for towels.
              </p>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
              <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Primary Issue</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>HVAC Failure</div>
              </motion.div>
              <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Secondary Issue</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Service Delay</div>
              </motion.div>
              <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem', borderLeft: '3px solid var(--critical)' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>System Priority</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--critical)' }}>CRITICAL</div>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Automated Operations Routing</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--surface-secondary)', padding: '1rem', borderRadius: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--critical)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>Maintenance Dispatch</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Immediate inspect/repair AC in Room 508</div>
                  </div>
                  <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '4px' }}>SLA: 15m</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--surface-secondary)', padding: '1rem', borderRadius: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--warning)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>Housekeeping Dispatch</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Expedite delivery of 2 towels to Room 508</div>
                  </div>
                  <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '4px' }}>SLA: 10m</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Risk & Recovery Prediction */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Review Risk Prediction */}
            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', background: 'linear-gradient(180deg, rgba(239, 68, 68, 0.05) 0%, transparent 100%)', borderTop: '2px solid var(--critical)' }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
                <ShieldAlert size={18} color="var(--critical)" /> Review Risk Prediction
              </h3>
              
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '3.5rem', fontWeight: 700, lineHeight: 1, color: 'var(--critical)', letterSpacing: '-0.05em' }}>92%</div>
                <div style={{ color: 'var(--text-secondary)', paddingBottom: '6px' }}>Probability of negative public review (TripAdvisor/Google).</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Guest Sentiment</span>
                  <span style={{ color: 'var(--critical)', fontWeight: 600 }}>Extremely Frustrated</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Churn Risk</span>
                  <span style={{ color: 'var(--critical)', fontWeight: 600 }}>High</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Brand Impact</span>
                  <span style={{ color: 'var(--warning)', fontWeight: 600 }}>Significant</span>
                </div>
              </div>
            </motion.div>

            {/* AI Guest Recovery Engine */}
            <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', borderTop: '2px solid var(--accent-primary)' }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
                <HeartHandshake size={18} color="var(--accent-primary)" /> Recovery Recommendations
              </h3>
              
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                AI recommends immediate manager intervention to mitigate review risk.
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--surface-secondary)', padding: '12px', borderRadius: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent-primary)', width: '16px', height: '16px' }} />
                  <span style={{ fontSize: '0.95rem' }}>Waive current room service charge</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--surface-secondary)', padding: '12px', borderRadius: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent-primary)', width: '16px', height: '16px' }} />
                  <span style={{ fontSize: '0.95rem' }}>Offer complimentary breakfast ($60 value)</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--surface-secondary)', padding: '12px', borderRadius: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" style={{ accentColor: 'var(--accent-primary)', width: '16px', height: '16px' }} />
                  <span style={{ fontSize: '0.95rem' }}>Upgrade room for remainder of stay</span>
                </label>
              </div>

              <button style={{ width: '100%', padding: '12px', background: 'var(--text-primary)', color: 'var(--bg-primary)', borderRadius: '8px', fontWeight: 600, marginTop: '1.5rem' }}>
                Execute Recovery Plan
              </button>
            </motion.div>

          </div>
        </motion.div>
      )}

    </div>
  );
};

export default ComplaintIntelligence;
