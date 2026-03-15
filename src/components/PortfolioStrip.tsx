import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const PortfolioStrip: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  const items = [
    { name: 'THE VERTICAL GARDEN', loc: 'MILAN', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop' },
    { name: 'OBSIDIAN VILLA', loc: 'MALIBU', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
    { name: 'THE MARBLE MONOLITH', loc: 'DUBAI', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop' },
    { name: 'GLASS SANCTUARY', loc: 'KYOTO', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2070&auto=format&fit=crop' },
    { name: 'ZENITH PAVILION', loc: 'ZURICH', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
    { name: 'IVORY TOWERS', loc: 'MILAN', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1935&auto=format&fit=crop' }
  ];

  return (
    <section ref={containerRef} style={{ background: '#050505', padding: '160px 0', overflow: 'hidden' }}>
      <div className="aura-container" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span style={{ color: 'var(--aura-gold)', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.4em', marginBottom: '1.5rem', display: 'block' }}>PORTFOLIO.</span>
            <h2 style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', color: '#fff' }}>CURATED <span style={{ fontStyle: 'italic', fontWeight: 300 }}>COLLECTION.</span></h2>
          </motion.div>
          <a href="/services" className="aura-btn" style={{ height: 'fit-content' }}>
            VIEW ALL WORKS <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      {/* Horizontal Strip */}
      <div style={{ paddingLeft: '6%' }}>
        <motion.div style={{ display: 'flex', gap: '30px', x }}>
          {items.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              style={{ minWidth: '450px', height: '600px', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
            >
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 60%, rgba(5,5,5,0.9) 100%)', zIndex: 1 }} />
              <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 1s ease' }} />
              
              {/* Overlay Info */}
              <div style={{ position: 'absolute', bottom: '40px', left: '40px', right: '40px', zIndex: 2 }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--aura-gold)', fontWeight: 800, letterSpacing: '0.25em', marginBottom: '10px', display: 'block' }}>{item.loc}</span>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 400 }}>{item.name}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioStrip;
