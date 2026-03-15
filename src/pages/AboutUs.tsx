import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Globe, ArrowDownRight } from 'lucide-react';

const AboutUs: React.FC = () => {

  return (
    <div className="aura-about" style={{ paddingTop: '160px', minHeight: '100vh', background: '#050505', color: '#fff' }}>
      <div className="aura-container">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ textAlign: 'center', marginBottom: '120px' }}
        >
          <span style={{ color: 'var(--aura-gold)', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.4em', marginBottom: '2rem', display: 'block' }}>OUR LEGACY.</span>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1, marginBottom: '2rem' }}>ARCHITECTS OF <br /> <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--aura-gold)' }}>DISTINCTION.</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--aura-text-dim)', lineHeight: 1.8 }}>
            Since 2008, Aura has been at the forefront of the global architectural shift, creating monoliths that transcend time and utility.
          </p>
        </motion.div>

        {/* Section 1: The Vision */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', marginBottom: '160px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{ position: 'relative' }}
          >
             <div style={{ position: 'absolute', inset: 0, border: '1px solid var(--aura-gold)', transform: 'translate(20px, 20px)', zIndex: 0 }} />
             <img 
               src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
               alt="Aura Architecture" 
               style={{ width: '100%', height: '600px', objectFit: 'cover', position: 'relative', zIndex: 1 }} 
             />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
             <h2 style={{ fontSize: '3rem', marginBottom: '2rem', lineHeight: 1.2 }}>A SYNTHESIS OF <br /><span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--aura-gold)' }}>FORM & SOUL.</span></h2>
             <p style={{ fontSize: '1.1rem', color: 'var(--aura-text-dim)', marginBottom: '2rem', lineHeight: 1.8 }}>
               Aura began as a boutique studio in Milan with a single mission: to redefine the dialogue between human inhabitants and the natural landscape. Today, we are a global collective of visionaries.
             </p>
             <p style={{ fontSize: '1.1rem', color: 'var(--aura-text-dim)', marginBottom: '3rem', lineHeight: 1.8 }}>
               Our commitment to the "Lux-Monolith" aesthetic—characterized by high-contrast materials, vast open spaces, and intentional lighting—has set a new standard for modern living.
             </p>
             <a href="/services" className="aura-btn aura-btn-gold">OUR PHILOSOPHY <ArrowDownRight size={18} /></a>
          </motion.div>
        </div>

        {/* Section 2: Global Presence (Image) */}
        <section style={{ marginBottom: '160px' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            style={{ height: '500px', width: '100%', overflow: 'hidden', position: 'relative', borderRadius: '4px' }}
          >
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.4)', zIndex: 1 }} />
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop" 
              alt="Global Studio" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
               <h3 style={{ fontSize: '4rem', fontWeight: 300, letterSpacing: '0.2em', textAlign: 'center' }}>GLOBAL <br /> <span style={{ fontWeight: 800, color: 'var(--aura-gold)' }}>INFLUENCE.</span></h3>
            </div>
          </motion.div>
        </section>

        {/* Section 3: Values & Heritage */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '80px', marginBottom: '160px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
             <h2 style={{ fontSize: '3rem', marginBottom: '2rem', lineHeight: 1.2 }}>THE CRAFT OF <br /><span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--aura-gold)' }}>EXCELLENCE.</span></h2>
             <div style={{ display: 'grid', gap: '40px' }}>
                {[
                  { icon: <Award size={32} />, t: 'CURATED PRECISION', d: 'Every square millimeter is intentional. We prioritize the artisan over the automated.' },
                  { icon: <Shield size={32} />, t: 'ABSOLUTE DISCRETION', d: 'We serve the world’s most influential individuals with unwavering confidentiality.' },
                  { icon: <Globe size={32} />, t: 'CULTURAL CONTEXT', d: 'We respect the heritage of every landscape while introducing futuristic perspectives.' }
                ].map((v, i) => (
                  <div key={i} style={{ display: 'flex', gap: '25px', alignItems: 'flex-start' }}>
                    <div style={{ color: 'var(--aura-gold)', marginTop: '5px' }}>{v.icon}</div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '10px' }}>{v.t}</h4>
                      <p style={{ color: 'var(--aura-text-dim)', fontSize: '0.9rem', lineHeight: 1.6 }}>{v.d}</p>
                    </div>
                  </div>
                ))}
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
             <img 
               src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop" 
               alt="Heritage" 
               style={{ width: '100%', height: '700px', objectFit: 'cover' }} 
             />
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default AboutUs;
