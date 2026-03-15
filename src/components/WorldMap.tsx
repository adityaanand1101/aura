import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LocationMarker from './LocationMarker';

const WorldMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  const locations = [
    { city: 'Dubai', top: '45%', left: '60%', info: 'Hub for luxury properties and high-end real estate investments.' },
    { city: 'New York', top: '35%', left: '28%', info: 'Premier market for penthouses and urban architectural marvels.' },
    { city: 'London', top: '32%', left: '48%', info: 'Gateway to historic estates and modern, exclusive residences.' },
    { city: 'Singapore', top: '55%', left: '75%', info: 'Dynamic market for futuristic homes and smart living spaces.' },
    { city: 'Los Angeles', top: '38%', left: '20%', info: 'Home to celebrity estates and innovative architectural designs.' },
    { city: 'Sydney', top: '75%', left: '85%', info: 'Oceanfront villas and modern urban sanctuaries.' },
    { city: 'Paris', top: '35%', left: '50%', info: 'Historic townhouses and elegant apartments in the heart of culture.' },
    { city: 'Hong Kong', top: '50%', left: '78%', info: 'Vertical living masterpieces and panoramic city views.' },
    { city: 'Rio de Janeiro', top: '65%', left: '35%', info: 'Luxurious beachfront properties and hillside retreats.' },
    { city: 'Tokyo', top: '38%', left: '85%', info: 'Zen-inspired modern homes and unique urban residences.' }
  ];

  return (
    <section ref={containerRef} className="section-padding" style={{ background: '#050505', color: '#fff', position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      
      <div className="aura-container" style={{ position: 'relative', zIndex: 10, width: '100%' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ textAlign: 'center', marginBottom: '6rem' }}
        >
          <span style={{ color: 'var(--aura-gold)', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.4em', marginBottom: '2rem', display: 'block' }}>OUR NETWORK.</span>
          <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', color: '#fff', lineHeight: 1 }}>GLOBAL <span style={{ color: 'var(--aura-gold)', fontStyle: 'italic', fontWeight: 300 }}>PRESENCE.</span></h2>
          <p style={{ color: 'var(--aura-text-dim)', maxWidth: '600px', margin: '2rem auto 0', fontSize: '1rem', lineHeight: 1.8 }}>
            From Manhattan penthouses to Dubai palms, we are strategically positioned in the world's most influential real estate markets.
          </p>
        </motion.div>

        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', maxWidth: '1100px', margin: '0 auto' }}>
          {/* Abstract Map Background */}
          <motion.div 
            style={{ 
              position: 'absolute', 
              inset: 0, 
              background: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg") no-repeat center center', 
              backgroundSize: 'contain', 
              filter: 'invert(1) brightness(0.4) contrast(1.2)', 
              opacity: 0.2,
              y
            }} 
          />

          {locations.map((loc, i) => (
            <LocationMarker 
              key={i} 
              loc={loc} 
              index={i} 
              containerRef={containerRef} 
            />
          ))}
        </div>
      </div>

      {/* Decorative Gradient */}
      <div style={{ position: 'absolute', bottom: '-10%', left: '50%', transform: 'translateX(-50%)', width: '80%', height: '40%', background: 'radial-gradient(ellipse at center, rgba(197, 160, 89, 0.1) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none' }} />

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @media (max-width: 768px) {
          .section-padding {
            height: auto !important;
            padding-top: 100px;
            padding-bottom: 100px;
          }
        }
      `}</style>
    </section>
  );
};

export default WorldMap;
