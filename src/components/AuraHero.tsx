import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const AuraHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} style={{ height: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
      {/* Background Media */}
      <motion.div style={{ position: 'absolute', inset: 0, zIndex: 0, y }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0.7) 0%, rgba(5,5,5,0.9) 100%)', zIndex: 1 }} />
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Architecture" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </motion.div>

      <div className="aura-container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div style={{ opacity }}>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ color: 'var(--aura-gold)', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '2rem', display: 'block' }}
          >
            ESTABLISHED 2008
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7 }}
            style={{ fontSize: 'clamp(4rem, 10vw, 9rem)', color: '#fff', lineHeight: 0.9, marginBottom: '3rem' }}
          >
            ARCHITECTURE <br /> 
            <span style={{ fontStyle: 'italic', fontWeight: 300 }}>AS ART.</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
            style={{ display: 'flex', gap: '40px', alignItems: 'flex-end' }}
          >
            <a href="/services" className="aura-btn aura-btn-gold">
              VIEW MONOLITHS <ArrowDownRight size={18} />
            </a>
            <p style={{ color: 'var(--aura-text-dim)', maxWidth: '350px', fontSize: '0.9rem', marginBottom: '10px' }}>
              We design structures that define the horizon. Minimalist, functional, and deeply emotive.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}
      >
        <span style={{ fontSize: '0.6rem', color: 'var(--aura-gold)', letterSpacing: '0.3em', textTransform: 'uppercase', transform: 'rotate(90deg)', marginBottom: '30px' }}>SCROLL</span>
        <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, var(--aura-gold), transparent)' }} />
      </motion.div>
    </section>
  );
};

export default AuraHero;
