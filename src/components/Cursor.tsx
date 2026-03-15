import React, { useEffect, useState } from 'react';

const Cursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setHovered(target.tagName === 'A' || target.tagName === 'BUTTON' || target.getAttribute('role') === 'button');
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <>
      <div 
        className="cursor-dot" 
        style={{ 
          left: position.x, 
          top: position.y,
          transform: hovered ? 'translate(-50%, -50%) scale(1.5)' : 'translate(-50%, -50%)',
          transition: 'transform 0.1s ease-out'
        }} 
      />
      <div 
        className="cursor-outline" 
        style={{ 
          left: position.x, 
          top: position.y,
          width: hovered ? '60px' : '40px',
          height: hovered ? '60px' : '40px',
          borderColor: hovered ? 'var(--aura-gold)' : 'rgba(17, 17, 17, 0.2)',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s ease-out, height 0.2s ease-out, border-color 0.2s ease-out, transform 0.1s ease-out'
        }} 
      />
    </>
  );
};

export default Cursor;
