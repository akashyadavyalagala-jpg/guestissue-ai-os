import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle, MessageSquare, MoreHorizontal } from 'lucide-react';

const TaskBoardScreen = () => {
  // Mock data for the board
  const [columns] = useState([
    {
      id: 'pending', title: 'Pending', tasks: [
        { id: 1, title: 'Fix AC', room: '508', dept: 'Maintenance', priority: 'High', time: '10 mins ago' },
        { id: 2, title: 'Deliver Towels (x2)', room: '508', dept: 'Housekeeping', priority: 'Medium', time: '10 mins ago' },
        { id: 3, title: 'TV Remote Batteries', room: '312', dept: 'Housekeeping', priority: 'Low', time: '45 mins ago' }
      ]
    },
    {
      id: 'progress', title: 'In Progress', tasks: [
        { id: 4, title: 'Plumbing Inspection', room: '420', dept: 'Maintenance', priority: 'High', time: '1 hr ago' },
        { id: 5, title: 'Room Service Complaint', room: '205', dept: 'F&B', priority: 'Medium', time: '30 mins ago' }
      ]
    },
    {
      id: 'resolved', title: 'Resolved', tasks: [
        { id: 6, title: 'Guest Follow-up', room: '508', dept: 'Guest Services', priority: 'Medium', time: 'Just now', auto: true },
        { id: 7, title: 'WiFi Connectivity', room: '118', dept: 'IT', priority: 'Medium', time: '2 hrs ago' }
      ]
    }
  ]);

  return (
    <div style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Operational Task Board</h2>
        <p style={{ color: 'var(--text-secondary)' }}>AI generated tasks prioritized by impact.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '2rem',
        flex: 1,
        minHeight: 0
      }}>
        {columns.map((col) => (
          <div key={col.id} className="glass-panel" style={{ 
            display: 'flex', 
            flexDirection: 'column',
            background: 'rgba(18, 26, 45, 0.5)',
            border: '1px solid rgba(255,255,255,0.03)'
          }}>
            <div style={{ 
              padding: '1.25rem', 
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ 
                  width: '10px', height: '10px', borderRadius: '50%', 
                  background: col.id === 'pending' ? 'var(--critical)' : col.id === 'progress' ? 'var(--warning)' : 'var(--success)' 
                }} />
                {col.title}
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginLeft: '8px' }}>
                  ({col.tasks.length})
                </span>
              </h3>
              <MoreHorizontal size={18} color="var(--text-secondary)" />
            </div>
            
            <div style={{ 
              padding: '1rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1rem',
              overflowY: 'auto',
              flex: 1
            }}>
              {col.tasks.map((task, idx) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -2, boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}
                  style={{
                    background: 'var(--surface-secondary)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '1.25rem',
                    cursor: 'grab',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {task.auto && (
                    <div style={{ 
                      position: 'absolute', top: 0, left: 0, right: 0, height: '3px', 
                      background: 'linear-gradient(90deg, var(--accent-primary), #FDE08B)' 
                    }} />
                  )}
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ 
                      fontSize: '0.8rem', 
                      padding: '2px 8px', 
                      borderRadius: '4px',
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--text-secondary)'
                    }}>
                      {task.dept}
                    </span>
                    <span style={{ 
                      fontSize: '0.8rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '4px',
                      color: task.priority === 'High' ? 'var(--critical)' : task.priority === 'Medium' ? 'var(--warning)' : 'var(--success)'
                    }}>
                      <AlertTriangle size={12} /> {task.priority}
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 600 }}>{task.title}</h4>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MessageSquare size={14} /> Room {task.room}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={14} /> {task.time}
                    </span>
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

export default TaskBoardScreen;
