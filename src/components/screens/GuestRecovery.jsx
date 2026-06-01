import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, User, Mail, Gift, Check, Send, Sparkles } from 'lucide-react';

const GuestRecovery = () => {
  const [activeCase, setActiveCase] = useState(1);

  const recoveryCases = [
    { 
      id: 1, room: '508', guest: 'Mr. Thompson', status: 'VIP', issue: 'Severe AC Failure & Delayed Towels', 
      risk: 'High', sentiment: 'Frustrated' 
    },
    { 
      id: 2, room: '302', guest: 'Ms. Davis', status: 'Loyalty Member', issue: 'Flooded Bathroom', 
      risk: 'Critical', sentiment: 'Angry' 
    }
  ];

  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div>
        <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>Guest Recovery Center</h1>
        <p style={{ color: 'var(--text-secondary)' }}>AI-driven guest retention, personalized compensation, and review mitigation.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem', flex: 1 }}>
        
        {/* Left Sidebar: At-Risk Guests */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={18} /> At-Risk Guests
          </h3>
          
          {recoveryCases.map(rc => (
            <div 
              key={rc.id} 
              onClick={() => setActiveCase(rc.id)}
              style={{ 
                padding: '1.25rem', 
                background: activeCase === rc.id ? 'rgba(212, 175, 55, 0.1)' : 'var(--surface-secondary)',
                border: `1px solid ${activeCase === rc.id ? 'var(--accent-primary)' : 'var(--border)'}`,
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 600 }}>{rc.guest}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)' }}>{rc.status}</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>Room {rc.room} • {rc.issue}</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ fontSize: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--critical)', padding: '2px 8px', borderRadius: '4px' }}>Risk: {rc.risk}</span>
                <span style={{ fontSize: '0.75rem', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', padding: '2px 8px', borderRadius: '4px' }}>{rc.sentiment}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Main Content: AI Recovery Workflow */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <h2 style={{ fontSize: '1.75rem' }}>{recoveryCases.find(c => c.id === activeCase)?.guest}</h2>
                <span style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Room {recoveryCases.find(c => c.id === activeCase)?.room}
                </span>
              </div>
              <p style={{ color: 'var(--critical)', fontWeight: 500 }}>High risk of negative review on TripAdvisor.</p>
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent-primary)', border: '1px solid var(--accent-primary)', padding: '8px 16px', borderRadius: '8px', fontWeight: 600 }}>
              <HeartHandshake size={18} /> Initiate Recovery
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            
            {/* AI Compensation Engine */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                <Gift size={18} /> AI Recommended Compensation
              </h3>
              
              <div style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
                {[
                  { title: 'Free Breakfast ($60 Value)', desc: 'High conversion for service delays.', selected: true },
                  { title: 'Room Upgrade (Next Stay)', desc: 'Excellent for VIP retention.', selected: false },
                  { title: '15% Discount on Current Stay', desc: 'Use only if guest escalates further.', selected: false }
                ].map((comp, idx) => (
                  <div key={idx} style={{ padding: '1rem 1.5rem', borderBottom: idx !== 2 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'flex-start', gap: '1rem', background: comp.selected ? 'rgba(255,255,255,0.02)' : 'transparent', cursor: 'pointer' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${comp.selected ? 'var(--accent-primary)' : 'var(--text-secondary)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '2px' }}>
                      {comp.selected && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-primary)' }} />}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: comp.selected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{comp.title}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{comp.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Generated Apology */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                <Sparkles size={18} /> AI Generated Message
              </h3>
              
              <div style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-primary)', flex: 1 }}>
                  Dear Mr. Thompson,<br/><br/>
                  Please accept my sincere apologies for the discomfort caused by the AC failure in Room 508 and the delay in receiving fresh towels. This falls below our standard of service.<br/><br/>
                  As a gesture of our commitment to your comfort, we have added complimentary breakfast to your account for tomorrow morning.<br/><br/>
                  Our Director of Engineering has personally verified the AC is now functioning optimally. I will follow up with you personally at 6:00 PM to ensure your comfort.
                </p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                  <button style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Edit Message</button>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--text-primary)', color: 'var(--bg-primary)', padding: '8px 20px', borderRadius: '6px', fontWeight: 600, fontSize: '0.9rem' }}>
                    <Send size={16} /> Send via App
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Follow-up Workflow */}
          <div style={{ marginTop: '1rem' }}>
             <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Automated Workflow</h3>
             <div style={{ display: 'flex', gap: '2rem' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--success)' }}>
                 <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={16} /></div>
                 <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Issue Resolved</span>
               </div>
               <div style={{ width: '40px', height: '1px', background: 'var(--border)', alignSelf: 'center' }} />
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-primary)' }}>
                 <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--bg-primary)' }}>2</div>
                 <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Send Apology & Comp</span>
               </div>
               <div style={{ width: '40px', height: '1px', background: 'var(--border)', alignSelf: 'center' }} />
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
                 <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</div>
                 <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Follow-up (6:00 PM)</span>
               </div>
             </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default GuestRecovery;
