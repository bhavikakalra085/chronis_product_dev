import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Calendar, Monitor, ClipboardList, Timer, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';

const InsightCard = ({ insight }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <motion.div
      layout
      className="glass-panel"
      style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: insight.color }}></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
        <span style={{ fontSize: '11px', fontWeight: 600, color: insight.color, textTransform: 'uppercase', letterSpacing: '1px' }}>{insight.type}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Confidence:</span>
          <div style={{ width: '40px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
            <div style={{ width: `${insight.confidence}%`, height: '100%', background: insight.confidence > 85 ? 'var(--success)' : 'var(--warning)', borderRadius: '2px' }}></div>
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700, color: insight.confidence > 85 ? 'var(--success)' : 'var(--warning)' }}>{insight.confidence}%</span>
        </div>
      </div>
      
      <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px' }}>{insight.title}</h3>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>{insight.description}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        {insight.tags.map(tag => (
          <span key={tag} style={{ fontSize: '10px', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>{tag}</span>
        ))}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
              
              {/* Evidence Sources */}
              <div>
                <h4 style={{ fontSize: '12px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ClipboardList size={14} /> EVIDENCE SOURCES
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {insight.sources.map(source => (
                    <div key={source.name} style={{ fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'rgba(255,255,255,0.7)' }}>{source.name}</span>
                      <span style={{ color: 'var(--accent-blue)' }}>{source.duration} days</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why We Think This */}
              <div>
                <h4 style={{ fontSize: '12px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Info size={14} /> WHY WE THINK THIS
                </h4>
                <div style={{ fontSize: '12px', lineHeight: 1.5 }}>
                  <p style={{ marginBottom: '8px', color: 'rgba(255,255,255,0.7)' }}>{insight.reasoning}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {insight.metrics.map(m => (
                      <div key={m.label} style={{ background: 'rgba(255,255,255,0.03)', padding: '4px 8px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{m.label}</span>
                        <span style={{ color: m.value.startsWith('+') ? 'var(--success)' : 'var(--error)' }}>{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Missing Data & Uncertainty */}
              <div>
                <h4 style={{ fontSize: '12px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertTriangle size={14} /> UNCERTAINTY & GAPS
                </h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {insight.gaps.map(gap => (
                    <li key={gap} style={{ fontSize: '11px', color: 'rgba(255,184,0,0.8)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--warning)' }}></div>
                      {gap}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isExpanded && (
        <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '11px', marginTop: '10px' }}>
          Click to expand evidence & metrics
        </div>
      )}
    </motion.div>
  );
};

const InsightExplorer = () => {
  const insights = [
    {
      title: 'Morning Productivity Optimization',
      type: 'Performance',
      confidence: 91,
      color: 'var(--accent-blue)',
      description: 'Your cognitive throughput peaks significantly between 08:30 AM and 11:00 AM after 7+ hours of sleep.',
      tags: ['Cognitive', 'Routine', 'Optimal'],
      reasoning: 'Probabilistic correlation between morning session depth and previous night sleep architecture.',
      sources: [
        { name: 'Calendar Activity', duration: 42 },
        { name: 'Screen Usage', duration: 31 },
        { name: 'Task Completion', duration: 28 },
        { name: 'Session Duration', duration: 47 },
      ],
      metrics: [
        { label: 'Morning Productivity', value: '+34%' },
        { label: 'Afternoon Productivity', value: '+12%' },
        { label: 'Evening Productivity', value: '-8%' },
      ],
      gaps: ['Weekend activity unavailable', 'Missing device data for 3 days', 'No location context for lunch periods'],
    },
    {
      title: 'Social Density Correlation',
      type: 'Cognitive',
      confidence: 76,
      color: 'var(--accent-purple)',
      description: 'Increased social engagement positively correlates with next-day alpha brainwave stability and mood resilience.',
      tags: ['Social', 'Well-being', 'Correlation'],
      reasoning: 'Analysis of microphone ambient density against self-reported mood and HRV recovery.',
      sources: [
        { name: 'Microphone Context', duration: 14 },
        { name: 'Mood Logs', duration: 30 },
        { name: 'HRV Sensor', duration: 21 },
      ],
      metrics: [
        { label: 'Social Density Peak', value: '+18%' },
        { label: 'Next Day Mood', value: '+22%' },
      ],
      gaps: ['Limited social interaction data', 'Missing Oura data for 6 days', 'Unlabeled ambient noise periods'],
    },
    {
      title: 'Late Night Screen Latency',
      type: 'Biological',
      confidence: 88,
      color: 'var(--error)',
      description: 'Device interaction after 11:30 PM is strongly predictive of delayed cortisol peak and morning inertia.',
      tags: ['Circadian', 'Sleep Debt', 'Risk'],
      reasoning: 'Inverse relationship between blue light exposure and stage 2 sleep duration.',
      sources: [
        { name: 'Screen Time', duration: 60 },
        { name: 'Thermal Sensor', duration: 45 },
        { name: 'Sleep Tracker', duration: 40 },
      ],
      metrics: [
        { label: 'Sleep Latency', value: '+45m' },
        { label: 'Morning Focus', value: '-18%' },
      ],
      gaps: ['Blue light filter status unknown', 'Incomplete night-shift logs', 'Bedroom light sensor offline'],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 700 }}>Insight Explorer</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Transparency-first behavioral analysis</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="glass-card" style={{ padding: '8px', background: 'transparent', cursor: 'pointer' }}><Search size={20} /></button>
          <button className="glass-card" style={{ padding: '8px', background: 'transparent', cursor: 'pointer' }}><Filter size={20} /></button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
        {insights.map((insight, i) => (
          <InsightCard key={i} insight={insight} />
        ))}
      </div>

      <section className="glass-panel" style={{ marginTop: '32px', padding: '32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(0, 242, 255, 0.2)' }}>
        <CheckCircle2 size={32} color="var(--accent-blue)" style={{ marginBottom: '16px' }} />
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>Probabilistic Framework v2.4</h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '14px' }}>
          Chronis insights are **probabilistic, not absolute**. We expose evidence and confidence scores to ensure transparency. 
          When data is missing, we reflect that uncertainty directly in our predictions.
        </p>
      </section>
    </motion.div>
  );
};

export default InsightExplorer;
