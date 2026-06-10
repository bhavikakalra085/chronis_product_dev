import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Shield, Database, Link, ChevronRight, LogOut, Download, Cpu, Trash2, Globe, Monitor, Timer } from 'lucide-react';

const DataLink = ({ name, status, icon: Icon }) => (
  <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
        <Icon size={20} color="var(--accent-blue)" />
      </div>
      <div>
        <div style={{ fontSize: '15px', fontWeight: 600 }}>{name}</div>
        <div style={{ fontSize: '12px', color: status === 'Connected' ? 'var(--success)' : 'var(--text-secondary)' }}>{status}</div>
      </div>
    </div>
    <ChevronRight size={18} color="var(--text-secondary)" />
  </div>
);

const SettingItem = ({ title, subtitle, icon: Icon, action }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <div style={{ color: 'var(--text-secondary)' }}><Icon size={18} /></div>
      <div>
        <div style={{ fontSize: '14px', fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{subtitle}</div>
      </div>
    </div>
    {action}
  </div>
);

const Profile = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))', margin: '0 auto 16px', padding: '2px' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 700 }}>JD</div>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 700 }}>John Doe</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Cognitive Profile: Optimized Type A | User ID: #82419</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
        
        {/* Data Ownership & Sources */}
        <section>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-secondary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={16} /> Data Sovereignty
          </h3>
          <div className="glass-panel" style={{ padding: '20px', marginBottom: '16px' }}>
            <DataLink name="Apple Health" status="Connected" icon={Shield} />
            <DataLink name="Oura Ring API" status="Disconnected" icon={Link} />
            <DataLink name="RescueTime AI" status="Connected" icon={Monitor} />
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <button className="glass-card" style={{ flex: 1, padding: '12px', fontSize: '13px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid var(--glass-border)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Download size={14} /> Export Report
              </button>
              <button className="glass-card" style={{ flex: 1, padding: '12px', fontSize: '13px', background: 'var(--accent-blue)', color: '#000', border: 'none', cursor: 'pointer', fontWeight: 700 }}>
                Connect New
              </button>
            </div>
          </div>
        </section>

        {/* Technical Controls & Privacy */}
        <section>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-secondary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={16} /> System Settings
          </h3>
          <div className="glass-panel" style={{ padding: '24px' }}>
            
            <SettingItem 
              title="On-Device Intelligence" 
              subtitle="All models run locally on neural hardware."
              icon={Cpu}
              action={<div style={{ width: '36px', height: '20px', background: 'var(--success)', borderRadius: '10px', position: 'relative' }}><div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }}></div></div>}
            />

            <SettingItem 
              title="Data Retention" 
              subtitle="Current: 90 days rolling window."
              icon={Timer}
              action={<span style={{ fontSize: '12px', color: 'var(--accent-blue)' }}>Adjust</span>}
            />

            <SettingItem 
              title="Model Version" 
              subtitle="Chronis-Core v2.4 (Stability Optimized)"
              icon={Globe}
              action={<span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>Latest</span>}
            />

            <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '8px 0 24px' }}></div>

            <button style={{ width: '100%', background: 'transparent', border: '1px solid var(--error)', color: 'var(--error)', padding: '12px', borderRadius: '8px', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
              <Trash2 size={16} /> Purge Behavioral Instance
            </button>
          </div>
        </section>

      </div>
    </motion.div>
  );
};

export default Profile;
