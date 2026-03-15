import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

const ContactUs: React.FC = () => {

  return (
    <div className="aura-contact" style={{ paddingTop: '160px', minHeight: '100vh', background: 'var(--aura-bg)' }}>
      <div className="aura-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ textAlign: 'center', marginBottom: '100px' }}
        >
          <h1 style={{ fontSize: '5rem', marginBottom: '2rem' }}>Private Consultation.</h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.25rem', color: 'var(--aura-muted)' }}>
            Experience the zenith of luxury real estate service. Our specialists are ready to help you find your next signature residence.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '100px', marginBottom: '160px' }}>
           <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, ease: "easeOut" }}
           >
              <form style={{ display: 'flex', flexDirection: 'column', gap: '40px' }} onSubmit={(e) => e.preventDefault()}>
                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                       <label style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Full Name</label>
                       <input type="text" placeholder="Your name" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #ddd', padding: '15px 0', fontSize: '1.2rem', outline: 'none' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                       <label style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Email Address</label>
                       <input type="email" placeholder="Email address" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #ddd', padding: '15px 0', fontSize: '1.2rem', outline: 'none' }} />
                    </div>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Subject</label>
                    <select style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #ddd', padding: '15px 0', fontSize: '1.2rem', outline: 'none', color: '#666' }}>
                       <option>Property Acquisition</option>
                       <option>Investment Advisory</option>
                       <option>Asset Management</option>
                       <option>Media & PR Inquiry</option>
                    </select>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Your Message</label>
                    <textarea placeholder="Describe your requirement..." style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #ddd', padding: '15px 0', fontSize: '1.2rem', outline: 'none', minHeight: '150px', resize: 'none' }}></textarea>
                 </div>
                 <button className="aura-btn" style={{ width: 'fit-content' }}>Send Message <ArrowRight size={18} /></button>
              </form>
           </motion.div>

           <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             style={{ padding: '80px', background: 'var(--aura-dark)', color: '#fff' }}
           >
              <h3 style={{ color: '#fff', fontSize: '2rem', marginBottom: '3rem' }}>Global Command.</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                 <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <MapPin size={24} color="var(--aura-gold)" />
                    <div>
                       <h4 style={{ color: '#fff', marginBottom: '8px' }}>London HQ</h4>
                       <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>45 Mayfair, London, W1J 8DH, UK</p>
                    </div>
                 </div>
                 <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <Phone size={24} color="var(--aura-gold)" />
                    <div>
                       <h4 style={{ color: '#fff', marginBottom: '8px' }}>Contact Line</h4>
                       <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>+44 20 7946 0958</p>
                    </div>
                 </div>
                 <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <Mail size={24} color="var(--aura-gold)" />
                    <div>
                       <h4 style={{ color: '#fff', marginBottom: '8px' }}>General Enquiries</h4>
                       <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>hello@aurarealestate.com</p>
                    </div>
                 </div>
              </div>
           </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
