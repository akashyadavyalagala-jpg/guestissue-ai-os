import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Search, Layers, AlertCircle, Users, CheckCircle2 } from 'lucide-react';

const ProcessingScreen = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { icon: <BrainCircuit />, text: "Analyzing Complaint..." },
    { icon: <Search />, text: "Identifying Room Number..." },
    { icon: <Layers />, text: "Detecting Issue Categories..." },
    { icon: <AlertCircle />, text: "Calculating Priority..." },
    { icon: <Users />, text: "Assigning Departments..." },
    { icon: <CheckCircle2 />, text: "Generating Resolution Plan..." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(timer);
        setTimeout(onComplete, 800);
        return prev;
      });
    }, 800);
    return () => clearInterval(timer);
  }, [onComplete, steps.length]);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '500px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <motion.div
            animate={{ 
              boxShadow: ['0 0 0px rgba(212, 175, 55, 0)', '0 0 40px rgba(212, 175, 55, 0.4)', '0 0 0px rgba(212, 175, 55, 0)']
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--surface-primary)',
              border: '2px solid var(--accent-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
            }}
          >
            <BrainCircuit size={40} color="var(--accent-primary)" />
          </motion.div>
          <h2 style={{ fontSize: '1.75rem' }}>Processing Guest Issue</h2>
          <p style={{ color: 'var(--text-secondary)' }}>GuestIssue AI is structuring the data.</p>
        </div>

        <div style={{ position: 'relative' }}>
          {/* Vertical Timeline Line */}
          <div style={{
            position: 'absolute',
            left: '23px',
            top: '0',
            bottom: '0',
            width: '2px',
            background: 'var(--border)',
            zIndex: 0
          }} />

          {/* Animated Timeline Fill */}
          <motion.div 
            initial={{ height: '0%' }}
            animate={{ height: `${(currentStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'absolute',
              left: '23px',
              top: '0',
              width: '2px',
              background: 'var(--accent-primary)',
              zIndex: 1
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', zIndex: 2 }}>
            <AnimatePresence>
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: index <= currentStep ? 1 : 0.3, 
                    x: 0,
                    scale: index === currentStep ? 1.05 : 1
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    color: index <= currentStep ? 'var(--text-primary)' : 'var(--text-secondary)',
                    transition: 'color 0.3s'
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: index <= currentStep ? 'var(--surface-primary)' : 'var(--bg-primary)',
                    border: `2px solid ${index <= currentStep ? 'var(--accent-primary)' : 'var(--border)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s'
                  }}>
                    {React.cloneElement(step.icon, { 
                      size: 20, 
                      color: index <= currentStep ? 'var(--accent-primary)' : 'var(--text-secondary)' 
                    })}
                  </div>
                  <span style={{ fontSize: '1.1rem', fontWeight: index === currentStep ? 600 : 400 }}>
                    {step.text}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessingScreen;
