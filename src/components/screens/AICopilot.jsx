import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Sparkles, BrainCircuit, User, ArrowRight, Activity, TrendingUp } from 'lucide-react';

const AICopilot = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello Elena. I am your GuestIssue OS Copilot. How can I assist with your operations today?', type: 'text' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg, type: 'text' }]);
    setInput('');
    setIsTyping(true);

    // Mock AI responses based on common queries
    setTimeout(() => {
      setIsTyping(false);
      if (userMsg.toLowerCase().includes('complain') || userMsg.toLowerCase().includes('increase')) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          type: 'complex',
          content: 'Complaints have increased by 14% this week. The primary driver is a cluster of HVAC failures on Floor 5, followed by housekeeping delays during the evening shift (4PM - 8PM).',
          widget: 'chart'
        }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          type: 'text',
          content: 'I have analyzed the current active cases. There are 3 critical escalations requiring immediate attention. Would you like me to open the Guest Recovery workflow for them?'
        }]);
      }
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', padding: '2rem 3rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Sparkles size={24} color="var(--accent-primary)" /> AI Operations Copilot
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Natural language interface for property intelligence.</p>
        </div>
      </div>

      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        
        {/* Chat Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ 
                display: 'flex', 
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                gap: '1rem',
                alignItems: 'flex-start'
              }}
            >
              <div style={{ 
                width: '36px', height: '36px', borderRadius: '50%', 
                background: msg.role === 'user' ? 'linear-gradient(to top right, #3B82F6, #8B5CF6)' : 'rgba(212, 175, 55, 0.1)',
                border: msg.role === 'user' ? 'none' : '1px solid var(--accent-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                {msg.role === 'user' ? <User size={18} color="white" /> : <BrainCircuit size={18} color="var(--accent-primary)" />}
              </div>
              
              <div style={{ 
                background: msg.role === 'user' ? 'var(--surface-secondary)' : 'transparent',
                border: msg.role === 'user' ? '1px solid var(--border)' : 'none',
                padding: msg.role === 'user' ? '1rem 1.25rem' : '0.5rem 0',
                borderRadius: '12px',
                borderTopRightRadius: msg.role === 'user' ? 0 : '12px',
                borderTopLeftRadius: msg.role === 'user' ? '12px' : 0,
                maxWidth: '80%',
                fontSize: '1.05rem',
                lineHeight: 1.6,
                color: 'var(--text-primary)'
              }}>
                {msg.content}

                {/* Complex Data Widgets */}
                {msg.type === 'complex' && msg.widget === 'chart' && (
                  <div style={{ marginTop: '1.5rem', background: 'var(--surface-primary)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', gap: '2rem' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Complaint Volume (This Week)</div>
                      <div style={{ height: '100px', display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                        {[30, 45, 20, 60, 80, 50, 90].map((h, i) => (
                          <div key={i} style={{ flex: 1, background: i === 6 ? 'var(--critical)' : 'var(--surface-secondary)', height: `${h}%`, borderRadius: '4px 4px 0 0' }} />
                        ))}
                      </div>
                    </div>
                    <div style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '8px', borderLeft: '2px solid var(--critical)' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Highest Spike</div>
                        <div style={{ fontWeight: 600, color: 'var(--critical)' }}>Floor 5 HVAC</div>
                      </div>
                      <button style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)', padding: '8px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        Create Work Order <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
               <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(212, 175, 55, 0.1)', border: '1px solid var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BrainCircuit size={18} color="var(--accent-primary)" />
              </div>
              <div style={{ display: 'flex', gap: '4px' }}>
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} style={{ width: '6px', height: '6px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} style={{ width: '6px', height: '6px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} style={{ width: '6px', height: '6px', background: 'var(--text-secondary)', borderRadius: '50%' }} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div style={{ padding: '0 2rem', display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
          {['Why are complaints increasing?', 'Which floor has the highest risk?', 'What department is underperforming?', 'Generate a daily summary report'].map(prompt => (
            <button 
              key={prompt}
              onClick={() => setInput(prompt)}
              style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '8px 16px', borderRadius: '20px', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--border)', background: 'rgba(11, 16, 32, 0.5)' }}>
          <div style={{ position: 'relative' }}>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Copilot about property operations..."
              style={{ 
                width: '100%', 
                background: 'var(--surface-primary)', 
                border: '1px solid var(--border)', 
                borderRadius: '12px', 
                padding: '1.25rem 4rem 1.25rem 1.5rem', 
                fontSize: '1.05rem', 
                color: 'var(--text-primary)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
              }}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim()}
              style={{ 
                position: 'absolute', 
                right: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                background: input.trim() ? 'var(--text-primary)' : 'var(--surface-secondary)', 
                color: input.trim() ? 'var(--bg-primary)' : 'var(--text-secondary)',
                padding: '10px', 
                borderRadius: '8px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AICopilot;
