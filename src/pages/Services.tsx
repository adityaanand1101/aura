import React from 'react';
import { motion } from 'framer-motion';
import { Key, Home as HomeIcon, ShieldCheck, Compass, Layers, Globe, ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {

  const services = [
    {
      icon: <Globe size={40} strokeWidth={1} />,
      title: 'GLOBAL ACQUISITION',
      desc: 'Exclusive access to off-market estates and luxury properties worldwide through our elite network of architectural scouts.',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop'
    },
    {
      icon: <Key size={40} strokeWidth={1} />,
      title: 'PRIVATE PORTFOLIOS',
      desc: 'Discreet management and brokerage for high-net-worth property portfolios, ensuring absolute privacy for our clientele.',
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop'
    },
    {
      icon: <Compass size={40} strokeWidth={1} />,
      title: 'STRATEGIC ADVISORY',
      desc: 'Data-driven insights for luxury real estate investments, providing clarity in the most complex global markets.',
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
    },
    {
      icon: <ShieldCheck size={40} strokeWidth={1} />,
      title: 'WHITE-GLOVE CONCIERGE',
      desc: 'Handling every minute detail, from legal due diligence to interior transition, with uncompromising precision.',
      img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop'
    },
    {
      icon: <HomeIcon size={40} strokeWidth={1} />,
      title: 'SIGNATURE RESIDENCES',
      desc: 'Award-winning architectural masterpieces designed for those who demand an extraordinary living experience.',
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop'
    },
    {
      icon: <Layers size={40} strokeWidth={1} />,
      title: 'ESTATE MANAGEMENT',
      desc: 'Continuous management and maintenance for global property holdings, preserving the legacy of your assets.',
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop'
    }
  ];

  return (
    <div className="aura-services" style={{ paddingTop: '160px', minHeight: '100vh', background: '#050505', color: '#fff' }}>
      <div className="aura-container">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ textAlign: 'center', marginBottom: '120px' }}
        >
          <span style={{ color: 'var(--aura-gold)', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.4em', marginBottom: '2rem', display: 'block' }}>OUR EXPERTISE.</span>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1, marginBottom: '2rem' }}>ELITE <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--aura-gold)' }}>SOLUTIONS.</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--aura-text-dim)', lineHeight: 1.8 }}>
            We provide a comprehensive ecosystem of services designed for the global architectural elite, where precision meets artistry.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px', marginBottom: '160px' }}>
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1 }}
              whileHover={{ y: -10 }}
              style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}
            >
              <div style={{ height: '300px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(5,5,5,0.8))', zIndex: 1 }} />
                <img src={s.img} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: '20px', left: '30px', zIndex: 2, color: 'var(--aura-gold)' }}>
                  {s.icon}
                </div>
              </div>
              <div style={{ padding: '40px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 400, color: '#fff', marginBottom: '1.5rem', letterSpacing: '0.1em' }}>{s.title}</h3>
                <p style={{ color: 'var(--aura-text-dim)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '2rem' }}>{s.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--aura-gold)', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '0.2em', cursor: 'pointer' }}>
                  LEARN MORE <ArrowUpRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <section style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #000 100%)', border: '1px solid var(--aura-gold-muted)', padding: '100px 60px', borderRadius: '8px', marginBottom: '120px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', marginBottom: '2rem' }}>READY TO <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--aura-gold)' }}>COMMISSION?</span></h2>
            <p style={{ maxWidth: '600px', margin: '0 auto 40px', fontSize: '1.1rem', color: 'var(--aura-text-dim)' }}>
              Join our exclusive roster of clients and begin your journey toward architectural excellence.
            </p>
            <a href="/contact" className="aura-btn aura-btn-gold">START CONSULTATION</a>
          </div>
          <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(197, 160, 89, 0.05) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none' }} />
        </section>
      </div>
    </div>
  );
};

export default Services;
