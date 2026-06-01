import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';

const LandingScreen = ({ onStart }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      padding: '4rem 2rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background glow effects */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(11, 16, 32, 0) 70%)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ zIndex: 1, maxWidth: '800px' }}
      >
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(212, 175, 55, 0.1)',
          border: '1px solid rgba(212, 175, 55, 0.2)',
          padding: '6px 16px',
          borderRadius: '24px',
          color: 'var(--accent-primary)',
          fontSize: '0.875rem',
          fontWeight: 600,
          marginBottom: '2rem'
        }}>
          <Sparkles size={16} />
          <span>GuestIssue AI 2.0 is now available</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(3rem, 5vw, 4.5rem)',
          letterSpacing: '-0.03em',
          marginBottom: '1.5rem',
        }}>
          Transform Guest Complaints Into <span className="premium-gradient-text">Actionable Tasks</span> Instantly
        </h1>

        <p style={{
          fontSize: '1.25rem',
          color: 'var(--text-secondary)',
          marginBottom: '3rem',
          maxWidth: '600px',
          margin: '0 auto 3rem',
          lineHeight: 1.6
        }}>
          AI automatically extracts issue types, room numbers, priorities, and next actions so hotel teams can resolve problems faster and elevate the guest experience.
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          style={{
            background: 'var(--text-primary)',
            color: 'var(--bg-primary)',
            padding: '1rem 2rem',
            borderRadius: '12px',
            fontSize: '1.125rem',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 4px 20px rgba(255, 255, 255, 0.2)',
          }}
        >
          Interactive Demo
          <ArrowRight size={20} />
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          width: '100%',
          maxWidth: '1000px',
          marginTop: '6rem',
          zIndex: 1
        }}
      >
        {[
          { icon: <Zap size={24} color="var(--accent-primary)" />, title: 'Lightning Fast', desc: 'Process complex complaints in milliseconds.' },
          { icon: <ShieldCheck size={24} color="var(--success)" />, title: 'Enterprise Grade', desc: 'Built for luxury resorts and global hotel chains.' },
          { icon: <Sparkles size={24} color="#8B5CF6" />, title: 'Deep AI Analysis', desc: 'Identifies sentiment, priority, and required departments.' }
        ].map((feature, idx) => (
          <div key={idx} className="glass-panel" style={{
            padding: '2rem',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            transition: 'transform 0.3s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              background: 'var(--surface-secondary)',
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border)'
            }}>
              {feature.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>{feature.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{feature.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default LandingScreen;
