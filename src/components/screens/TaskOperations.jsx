import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle, MoreHorizontal, User, Tag, Zap } from 'lucide-react';

const TaskOperations = () => {
  const [columns] = useState([
    {
      id: 'pending', title: 'Open Tickets', count: 12, tasks: [
        { id: 1, title: 'HVAC Failure Investigation', room: '508', dept: 'Engineering', priority: 'Critical', time: '12m ago', guest: 'VIP', rootCause: 'Floor 5 AC Zone Anomaly' },
        { id: 2, title: 'Towel Delivery Expedite', room: '508', dept: 'Housekeeping', priority: 'High', time: '12m ago', guest: 'VIP', rootCause: 'Service Delay Pattern' },
      ]
    },
    {
      id: 'progress', title: 'In Progress', count: 4, tasks: [
        { id: 3, title: 'Plumbing Leak Repair', room: '420', dept: 'Engineering', priority: 'High', time: '1h ago', guest: 'Standard', rootCause: 'Pipe Aging' }
      ]
    },
    {
      id: 'resolved', title: 'Resolved (Today)', count: 31, tasks: [
        { id: 4, title: 'WiFi Connectivity Reset', room: '118', dept: 'IT', priority: 'Medium', time: '2h ago', guest: 'Loyalty', rootCause: 'Router Fault' }
      ]
    }
  ]);

  return (
    <div style={{ padding: '2rem 3rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>Task Operations</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Live department workflows and AI-assigned tasks.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ background: 'var(--surface-secondary)', border: '1px solid var(--border)', padding: '8px 16px', borderRadius: '6px', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
            Filter: All Departments
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flex: 1, minHeight: 0 }}>
        {columns.map((col) => (
          <div key={col.id} style={{ display: 'flex', flexDirection: 'column', flex: 1, background: 'rgba(18, 26, 45, 0.4)', borderRadius: '12px', border: '1px solid var(--border)', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: col.id === 'pending' ? 'var(--critical)' : col.id === 'progress' ? 'var(--warning)' : 'var(--success)' }} />
                {col.title}
                <span style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', marginLeft: '4px' }}>{col.count}</span>
              </h3>
              <MoreHorizontal size={18} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
            </div>
            
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', flex: 1 }}>
              {col.tasks.map((task, idx) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
                  className="glass-panel"
                  style={{ padding: '1.25rem', cursor: 'grab', position: 'relative' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {task.dept}
                    </span>
                    <span style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: task.priority === 'Critical' ? 'var(--critical)' : task.priority === 'High' ? 'var(--warning)' : 'var(--success)' }}>
                      <AlertTriangle size={12} /> {task.priority}
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', lineHeight: 1.3 }}>{task.title}</h4>
                  
                  {task.rootCause && (
                    <div style={{ marginBottom: '1rem', padding: '8px 10px', background: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.15)', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Zap size={14} /> AI Root Cause: {task.rootCause}
                    </div>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--surface-primary)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                      <User size={12} /> Room {task.room}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--surface-primary)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                      <Tag size={12} /> {task.guest}
                    </span>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {task.time}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '-4px' }}>
                      {/* Avatar stubs */}
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#4B5563', border: '2px solid var(--surface-primary)' }} />
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#3B82F6', border: '2px solid var(--surface-primary)', marginLeft: '-8px' }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskOperations;
