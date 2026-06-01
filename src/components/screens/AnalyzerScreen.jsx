import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Upload, Mic, CornerDownRight } from 'lucide-react';

const AnalyzerScreen = ({ onAnalyze }) => {
  const [complaintText, setComplaintText] = useState(
    "Hi, I am staying in room 508. The air conditioner isn't cooling properly and the room is extremely hot. I also requested fresh towels twice but nobody has delivered them yet."
  );
  const [activeTab, setActiveTab] = useState('text');

  const handleAnalyze = () => {
    // In a real app, this would be an API call. Here we pass the text forward.
    onAnalyze({ text: complaintText });
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      padding: '2rem'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '800px',
          padding: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}
      >
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Guest Issue Analyzer</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Input the guest's complaint to generate structured operational tasks.</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          {[
            { id: 'text', icon: <MessageSquare size={18} />, label: 'Text Input' },
            { id: 'upload', icon: <Upload size={18} />, label: 'Upload Audio/Text' },
            { id: 'voice', icon: <Mic size={18} />, label: 'Voice Record' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                background: activeTab === tab.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                transition: 'all 0.2s',
                fontWeight: 500
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative' }}>
          <textarea
            value={complaintText}
            onChange={(e) => setComplaintText(e.target.value)}
            placeholder="Type or paste the guest complaint here..."
            style={{
              width: '100%',
              minHeight: '200px',
              background: 'var(--surface-secondary)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '1.5rem',
              color: 'var(--text-primary)',
              fontSize: '1.1rem',
              resize: 'vertical',
              lineHeight: 1.6,
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--border-focus)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAnalyze}
            disabled={!complaintText.trim()}
            style={{
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              padding: '0.875rem 2rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              opacity: complaintText.trim() ? 1 : 0.5,
              cursor: complaintText.trim() ? 'pointer' : 'not-allowed'
            }}
          >
            <CornerDownRight size={18} />
            Analyze Complaint
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyzerScreen;
