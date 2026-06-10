import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle, CheckCircle2, ShieldCheck, Activity, ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

const ConfidenceBar = ({ label, value }) => (
  <div style={{ marginBottom: '12px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
      <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontSize: '12px', fontWeight: 600 }}>{value}%</span>
    </div>
    <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
      <div style={{ width: `${value}%`, height: '100%', background: value > 85 ? 'var(--success)' : 'var(--warning)', borderRadius: '2px' }}></div>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}
    >
      {/* Top Section: Stability & Confidence */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        
        {/* Hero: Stability Score */}
        <section className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '32px 20px' }}>
          <h2 style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '2px', marginBottom: '20px' }}>Behavioral Stability Score</h2>
          <div style={{ position: 'relative', width: '160px', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
              <circle cx="80" cy="80" r="72" stroke="rgba(255,255,255,0.05)" strokeWidth="10" fill="transparent" />
              <motion.circle
                cx="80" cy="80" r="72" stroke="var(--accent-blue)" strokeWidth="10" fill="transparent"
                strokeDasharray="452.39"
                initial={{ strokeDashoffset: 452.39 }}
                animate={{ strokeDashoffset: 452.39 - (452.39 * 0.84) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '36px', fontWeight: 800 }}>84%</span>
              <span style={{ fontSize: '10px', color: 'var(--success)' }}>+2.4% Optimal</span>
            </div>
          </div>
          <p style={{ marginTop: '20px', color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>
            Model Confidence: 92%. Stability is driven by high adherence to "Morning Focus" blocks.
          </p>
        </section>

        {/* New Data Confidence Card */}
        <section className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <ShieldCheck size={18} color="var(--success)" />
            <h3 style={{ fontSize: '15px', fontWeight: 700 }}>Source Data Trust</h3>
          </div>
          <ConfidenceBar label="Sleep Data (Oura/Thermal)" value={94} />
          <ConfidenceBar label="Productivity (Focus/Logs)" value={89} />
          <ConfidenceBar label="Mood Signals (Self-reported)" value={78} />
          <ConfidenceBar label="Social Signals (Ambient/Comm)" value={84} />
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '16px' }}>
            <Info size={10} style={{ marginRight: '4px' }} />
            Total trust weighted index: **86.2%**. Confidence is lower in "Mood" due to sparse subjective inputs.
          </p>
        </section>

      </div>

      {/* Second Row: Shifts & Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 2fr))', gap: '24px' }}>
        
        {/* Recent Behavioral Shifts */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="var(--accent-blue)" />
            Recent Behavioral Shifts
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(0, 255, 136, 0.1)', padding: '6px', borderRadius: '8px' }}><ArrowUpRight size={16} color="var(--success)" /></div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>Deep Work Focus Adherence</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Improved concentration over last 14 days</div>
                </div>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--success)', fontWeight: 700 }}>+18%</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(255, 77, 77, 0.1)', padding: '6px', borderRadius: '8px' }}><ArrowDownRight size={16} color="var(--error)" /></div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>Evening Energy Efficiency</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Productivity decrease after 8pm</div>
                </div>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--error)', fontWeight: 700 }}>-12%</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(0, 242, 255, 0.1)', padding: '6px', borderRadius: '8px' }}><ArrowUpRight size={16} color="var(--accent-blue)" /></div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>Social Interaction Density</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Meaningful engagement trend up</div>
                </div>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 700 }}>+24%</span>
            </div>
          </div>
        </div>

        {/* Missing Data / Context Gap */}
        <section className="glass-card" style={{ border: '1px solid rgba(255, 184, 0, 0.2)', padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, padding: '8px', opacity: 0.1 }}><AlertCircle size={80} /></div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <AlertCircle color="var(--warning)" size={24} style={{ flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: '15px', color: 'var(--warning)', fontWeight: 600, marginBottom: '6px' }}>Context Gap Detected</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Oura ring data hasn't synced in 6 hours. "Deep Sleep" metrics for last night are currently extrapolated using thermal patterns from bedroom sensors. 
                **Weekend activity data is currently missing**, reducing forecast confidence for the next 48 hours.
              </p>
            </div>
          </div>
        </section>

      </div>
    </motion.div>
  );
};

export default Dashboard;
