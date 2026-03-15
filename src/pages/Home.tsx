import React from 'react';
import { motion } from 'framer-motion';
import AuraHero from '../components/AuraHero';
import StatsMonolith from '../components/StatsMonolith';
import PortfolioStrip from '../components/PortfolioStrip';
import WorldMap from '../components/WorldMap';

const Home: React.FC = () => {
  return (
    <div className="home-aura" style={{ background: '#050505', color: '#fff' }}>
      <AuraHero />
      
      {/* Introduction Section */}
      <section className="section-padding" style={{ background: '#050505' }}>
        <div className="aura-container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '100px', alignItems: 'flex-start' }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', lineHeight: 1.1, color: '#fff' }}>
                REDEFINING THE <br /> 
                <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--aura-gold)' }}>ARCHITECTURAL PARADIGM.</span>
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '40px' }}>
                We believe that every structure should be a conversation between the landscape and the inhabitant. Our designs are a synthesis of high-performance engineering and emotive artistry.
              </p>
              <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                <div style={{ width: '60px', height: '1px', background: 'var(--aura-gold)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--aura-gold)' }}>EXPLORE OUR PHILOSOPHY</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <PortfolioStrip />
      <StatsMonolith />
      
      {/* Featured Quote Section */}
      <section className="section-padding" style={{ background: '#0A0A0A', position: 'relative', overflow: 'hidden' }}>
        <div className="aura-container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <span style={{ fontSize: '10rem', color: 'var(--aura-gold)', opacity: 0.1, position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', fontFamily: 'serif' }}>“</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', maxWidth: '900px', margin: '0 auto', color: '#fff', fontStyle: 'italic', fontWeight: 300 }}>
              Architecture is the learned game, correct and magnificent, of forms assembled in the light.
            </h2>
            <div style={{ marginTop: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '1px', height: '40px', background: 'var(--aura-gold)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--aura-gold)' }}>LE CORBUSIER</span>
            </div>
          </motion.div>
        </div>
      </section>

      <WorldMap />
    </div>
  );
};

export default Home;
