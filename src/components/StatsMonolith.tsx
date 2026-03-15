import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const StatsMonolith: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const stats = [
    { label: 'COMPLETED PROJECTS', val: '500+' },
    { label: 'GLOBAL LOCATIONS', val: '24' },
    { label: 'AWARDS WON', val: '82' },
    { label: 'YEARS OF CRAFT', val: '15' }
  ];

  return (
    <section ref={containerRef} className="section-padding" style={{ background: '#0A0A0A', color: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div className="aura-container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          {/* Monolith Text */}
          <motion.div>
            <span style={{ color: 'var(--aura-gold)', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.4em', marginBottom: '2rem', display: 'block' }}>OUR FOOTPRINT.</span>
            <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, marginBottom: '3rem' }}>DEFINING THE <span style={{ fontStyle: 'italic', fontWeight: 300 }}>HORIZON.</span></h2>
            <p style={{ color: 'var(--aura-text-dim)', fontSize: '1.1rem', maxWidth: '500px', lineHeight: 1.8 }}>
              Our architecture is more than just structure; it is the manifestation of identity, purpose, and the human spirit. From the heart of Europe to the pulse of Dubai, our monoliths stand as testaments to the art of building.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px' }}>
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '50px 30px', borderRadius: '4px', textAlign: 'center' }}
              >
                <div style={{ fontSize: '4rem', fontWeight: 400, fontFamily: 'var(--font-display)', color: 'var(--aura-gold)', marginBottom: '10px' }}>{stat.val}</div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--aura-text-dim)' }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Subtle Gradient */}
      <div style={{ position: 'absolute', right: '-10%', top: '20%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(197, 160, 89, 0.05) 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }} />
    </section>
  );
};

export default StatsMonolith;
