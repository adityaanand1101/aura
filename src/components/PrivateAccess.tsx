import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Lock } from 'lucide-react';

const PrivateAccess: React.FC = () => {
  const [activeInput, setActiveInput] = useState<number | null>(null);

  return (
    <section className="section-padding" style={{ background: '#1C1C1C', color: '#fff', position: 'relative' }}>
      
      {/* Decorative Gold Line */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1px', height: '100px', background: 'linear-gradient(to bottom, var(--aura-gold), transparent)' }}></div>

      <div className="aura-container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--aura-gold)', padding: '0.5rem 1rem', borderRadius: '99px', marginBottom: '2rem', color: 'var(--aura-gold)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
            <Lock size={14} /> PRIVATE CLIENT ACCESS
          </div>
          
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '0.5rem', color: '#fff' }}>Unlock the <span style={{ fontStyle: 'italic', color: 'var(--aura-gold)' }}>Unlisted.</span></h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
            Gain unparalleled entry to a curated collection of properties that transcend the ordinary. Our discreet network offers you a glimpse into a world of architectural masterpieces and exclusive investment opportunities, meticulously chosen for their rarity and distinction.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', marginBottom: '4rem' }}>
            Our most exclusive estates are never publicly listed. Request access to our private vault.
          </p>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} onSubmit={(e) => {
            e.preventDefault();
            alert('Your request has been sent! We will contact you shortly.');
            console.log('Form submitted:', {
              fullName: (e.target as any)[0].value,
              email: (e.target as any)[1].value,
              investmentRange: (e.target as any)[2].value,
            });
          }}>
            {[
              { label: 'Full Name', type: 'text' },
              { label: 'Private Email', type: 'email' },
              { label: 'Investment Range', type: 'select', options: ['$5M - $10M', '$10M - $25M', '$25M+'] }
            ].map((field, i) => (
              <div 
                key={i} 
                style={{ position: 'relative', borderBottom: `1px solid ${activeInput === i ? 'var(--aura-gold)' : 'rgba(255,255,255,0.2)'}`, transition: 'border-color 0.3s' }}
              >
                {field.type === 'select' ? (
                  <select 
                    style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', padding: '1rem 0', fontSize: '1.2rem', outline: 'none', cursor: 'pointer' }}
                    onFocus={() => setActiveInput(i)}
                    onBlur={() => setActiveInput(null)}
                  >
                    <option value="" disabled selected>Select Range</option>
                    {field.options?.map(opt => <option key={opt} value={opt} style={{ color: '#000' }}>{opt}</option>)}
                  </select>
                ) : (
                  <input 
                    type={field.type} 
                    placeholder={field.label} 
                    style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', padding: '1rem 0', fontSize: '1.2rem', outline: 'none' }}
                    onFocus={() => setActiveInput(i)}
                    onBlur={() => setActiveInput(null)}
                  />
                )}
              </div>
            ))}
            
            <motion.button 
              className="aura-btn" 
              style={{ background: 'var(--aura-gold)', color: '#000', marginTop: '2rem', width: '100%' }}
              whileHover={{ scale: 1.02, background: 'var(--aura-gold-light)' }}
              transition={{ duration: 0.2 }}
            >
              <span>Request Access</span> <ArrowRight size={18} />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default PrivateAccess;
