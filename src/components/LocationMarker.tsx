import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Location {
  city: string;
  top: string;
  left: string;
  info: string;
}

interface LocationMarkerProps {
  loc: Location;
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

const LocationMarker: React.FC<LocationMarkerProps> = ({ loc, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      style={{ position: 'absolute', top: loc.top, left: loc.left, cursor: 'pointer' }}
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ position: 'relative' }} className="location-marker-container">
        <span style={{ position: 'absolute', width: '12px', height: '12px', background: 'var(--aura-gold)', borderRadius: '50%', boxShadow: '0 0 20px var(--aura-gold)' }}></span>
        <span style={{ position: 'absolute', width: '12px', height: '12px', background: 'var(--aura-gold)', borderRadius: '50%', animation: 'pulse 2s infinite' }}></span>
        
        {/* City Name - Visible on Hover */}
        <motion.span 
          className="location-city-name"
          initial={{ opacity: 0, y: 10 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          style={{ 
            position: 'absolute', 
            top: '-30px', 
            left: '50%', 
            transform: 'translateX(-50%)', 
            whiteSpace: 'nowrap', 
            fontSize: '0.8rem', 
            letterSpacing: '0.1em', 
            color: '#fff', 
            textTransform: 'uppercase',
            pointerEvents: 'none'
          }}
        >
          {loc.city}
        </motion.span>

        {/* Tooltip - Visible on Hover */}
        <motion.div
          className="location-tooltip"
          initial={{ opacity: 0, y: 10 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          style={{
            position: 'absolute',
            top: '20px', // Position below the marker
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '0.8rem 1.2rem',
            borderRadius: '5px',
            minWidth: '200px',
            maxWidth: '250px',
            textAlign: 'center',
            fontSize: '0.9rem',
            color: '#fff',
            lineHeight: 1.4,
            pointerEvents: 'none'
          }}
        >
          {loc.info}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LocationMarker;
