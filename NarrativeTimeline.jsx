import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, BarChart3, ShieldAlert, Target, Info } from 'lucide-react';

const EvolutionNode = ({ month, title, confidence, summary, evidence, gaps, sentiment }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div style={{ position: 'relative', paddingLeft: '40px', marginBottom: '40px' }}>
      {/* Timeline Line */}
      <div style={{ position: 'absolute', left: '11px', top: '24px', bottom: '-40px', width: '2px', background: 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 100%)' }}></div>
      
      {/* Timeline Node Ring */}
      <div style={{ position: 'absolute', left: '0', top: '0', width: '24px', height: '24px', borderRadius: '50%', background: 'var(--bg-color)', border: `2px solid ${sentiment === 'positive' ? 'var(--success)' : 'var(--accent-blue)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: sentiment === 'positive' ? 'var(--success)' : 'var(--accent-blue)' }}></div>
      </div>

      <div className="glass-card" style={{ padding: '24px', cursor: 'pointer' }} onClick={() => setIsOpen(!isOpen)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{month} 2026</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '10px', color: 'var(--accent-blue)' }}>{confidence}% Confidence</span>
            {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </div>
        </div>
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>{title}</h3>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{summary}</p>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ marginTop: '24px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                
                <div>
                  <h4 style={{ fontSize: '11px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <BarChart3 size={14} /> SUPPORTING EVIDENCE
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {evidence.map(e => <li key={e} style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>• {e}</li>)}
                  </ul>
                </div>

                <div>
                  <h4 style={{ fontSize: '11px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldAlert size={14} /> MISSING DATA NOTES
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {gaps.map(g => <li key={g} style={{ fontSize: '12px', color: 'rgba(255,184,0,0.7)' }}>• {g}</li>)}
                  </ul>
                </div>

                <div className="glass-panel" style={{ padding: '16px', background: 'rgba(0,242,255,0.03)' }}>
                  <h4 style={{ fontSize: '11px', fontWeight: 700, marginBottom: '8px', color: 'var(--accent-blue)' }}>BEHAVIORAL SUMMARY</h4>
                  <p style={{ fontSize: '11px', lineHeight: 1.5, color: 'rgba(255,255,255,0.7)' }}>
                    Monthly delta shift: {sentiment === 'positive' ? '+14% Stability' : '-4% Variance'}. Model suggests this period represents a key pivot in long-term cognitive baseline.
                  </p>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const NarrativeTimeline = () => {
  const stages = [
    { month: 'January', title: 'Routine Stabilization', confidence: 91, sentiment: 'positive', summary: 'Experimental morning routine became more consistent, leading to baseline stability.', evidence: ['Consistent 7am wake times', 'Device latency normalization', 'HRV recovery +8%'], gaps: ['Weekend location data sparse', 'Oura sync failure Jan 14-16'] },
    { month: 'February', title: 'Productivity Peak', confidence: 87, sentiment: 'positive', summary: 'Observation of highest volume task completion periods across a 12-month period.', evidence: ['Deep work sessions avg 90m', 'Email response latency -22%', 'Calendar focus blocks 92% adherence'], gaps: ['Mood logs missing for 4 days', 'Secondary laptop usage untracked'] },
    { month: 'March', title: 'Stress Variance Period', confidence: 76, sentiment: 'neutral', summary: 'Detection of elevated physiological stress markers during major project deadlines.', evidence: ['Resting HR +4bpm', 'Sleep onset delay +24m', 'Increased evening device usage'], gaps: ['High uncertainty in mood correlation', 'Limited exercise data available'] },
    { month: 'April', title: 'Recovery Phase', confidence: 82, sentiment: 'positive', summary: 'Deliberate down-regulation observed. Indicators suggest successful metabolic recovery.', evidence: ['Stages 3 & REM sleep +12%', 'Active recovery mins +140/week', 'Lower ambient noise baseline'], gaps: ['Travel location context missing', 'Social interactions under-reported'] },
    { month: 'May', title: 'Flow State Optimization', confidence: 89, sentiment: 'positive', summary: 'Strongest focus period recorded since project inception. Peak cognitive alignment.', evidence: ['Single-tasking index 0.92', 'Interrupt frequency -42%', 'Subjective focus score 4.8/5.0'], gaps: ['Missing weekend productivity logs', 'Smart home sensor offline May 2-4'] },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 700 }}>Evolutionary Narrative</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Long-term behavioral storytelling and probabilistic change tracking</p>
      </div>

      <div style={{ padding: '0 10px' }}>
        {stages.map((stage, i) => (
          <EvolutionNode key={i} {...stage} />
        ))}
      </div>

      <div className="glass-panel" style={{ marginTop: '20px', padding: '24px', display: 'flex', gap: '20px', alignItems: 'center', background: 'rgba(188, 19, 254, 0.05)', border: '1px solid rgba(188, 19, 254, 0.2)' }}>
        <Target color="var(--accent-purple)" size={24} />
        <div>
          <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--accent-purple)' }}>Next Milestone: Predictive Forecasting</h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Based on this evolution, we anticipate a stabilization plateau for the next 21 days before the next high-performance cycle.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default NarrativeTimeline;
