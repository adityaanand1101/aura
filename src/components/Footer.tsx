import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer style={{ background: '#050505', color: '#fff', padding: '120px 0 40px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="aura-container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '80px', marginBottom: '100px' }}>
          
          {/* Brand */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.4em', marginBottom: '30px', display: 'block' }}>
              AURA.
            </Link>
            <p style={{ color: 'var(--aura-text-dim)', maxWidth: '300px', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '40px' }}>
              We design structures that define the horizon. Minimalist, functional, and deeply emotive spaces across the globe.
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" style={{ color: 'var(--aura-gold)', opacity: 0.6, transition: '0.3s' }}>
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.25em', marginBottom: '40px' }}>EXPLORE</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {['HOME', 'ABOUT', 'SERVICES', 'PORTFOLIO', 'BLOG'].map(item => (
                <Link key={item} to={`/${item.toLowerCase()}`} style={{ textDecoration: 'none', color: 'var(--aura-text-dim)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em' }}>
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.25em', marginBottom: '40px' }}>OFFICES</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '0.75rem', color: 'var(--aura-text-dim)', fontWeight: 700, letterSpacing: '0.15em' }}>
              <span>DUBAI, UAE</span>
              <span>SINGAPORE</span>
              <span>MILAN, ITALY</span>
              <span>LONDON, UK</span>
              <span>NEW YORK, USA</span>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '0.25em', marginBottom: '40px' }}>THE JOURNAL</h4>
            <p style={{ color: 'var(--aura-text-dim)', fontSize: '0.8rem', marginBottom: '30px' }}>Sign up for our quarterly architectural insights.</p>
            <div style={{ position: 'relative', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                style={{ background: 'none', border: 'none', color: '#fff', fontSize: '0.75rem', letterSpacing: '0.2em', width: '100%', outline: 'none' }} 
              />
              <button style={{ position: 'absolute', right: 0, top: 0, background: 'none', border: 'none', color: 'var(--aura-gold)', cursor: 'pointer' }}>
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', fontWeight: 800, letterSpacing: '0.2em' }}>
          <span>© {new Date().getFullYear()} AURA ARCHITECTURE GROUP. ALL RIGHTS RESERVED.</span>
          <div style={{ display: 'flex', gap: '30px' }}>
            <span>PRIVACY POLICY</span>
            <span>TERMS OF SERVICE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
