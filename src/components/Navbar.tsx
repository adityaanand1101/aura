import React, { useState, useEffect } from 'react';
import { useScroll } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => setHasScrolled(latest > 100));
  }, [scrollY]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: 'BLOG', path: '/blog' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <nav 
      style={{ 
        position: 'fixed', 
        top: 0, left: 0, right: 0, 
        zIndex: 1000, 
        padding: hasScrolled ? '15px 0' : '40px 0', 
        transition: 'all 0.4s ease',
        background: hasScrolled ? 'rgba(5, 5, 5, 0.9)' : 'transparent',
        backdropFilter: hasScrolled ? 'blur(20px)' : 'none',
        borderBottom: hasScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none'
      }}
    >
      <div className="aura-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.4em', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '30px', height: '30px', border: '2px solid var(--aura-gold)', borderRadius: '2px' }} />
          AURA.
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }} className="nav-desktop">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              style={{ 
                textDecoration: 'none', 
                color: pathname === link.path ? 'var(--aura-gold)' : 'var(--aura-white)', 
                fontSize: '0.75rem', 
                fontWeight: 800, 
                letterSpacing: '0.25em',
                transition: 'color 0.3s ease'
              }}
            >
              {link.name}
            </Link>
          ))}
          <a href="/contact" className="aura-btn" style={{ padding: '12px 25px', fontSize: '0.65rem' }}>
            PRIVATE ACCESS <ArrowUpRight size={14} />
          </a>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)} 
          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'none' }} 
          className="nav-mobile-btn"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
