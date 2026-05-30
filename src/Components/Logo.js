import React from 'react';

const Logo = ({ iconSize = "32px", fontSize = "1.5rem", showText = true }) => {
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '12px', 
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      cursor: 'pointer'
    }}>
      {/* LOGO ICON (The "IQ" Square) */}
      <div style={{
        width: iconSize,
        height: iconSize,
        background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 15px rgba(244, 63, 94, 0.4)'
      }}>
        <span style={{ 
          color: '#fff', 
          fontWeight: '900', 
          fontSize: `calc(${iconSize} * 0.5)`,
          letterSpacing: '-1px'
        }}>IQ</span>
      </div>

      {/* LOGO TEXT (InterviewIQ) */}
      {showText && (
        <h2 style={{ 
          margin: 0,
          fontSize: fontSize, 
          fontWeight: '800', 
          color: '#fff',
          letterSpacing: '-0.5px',
          display: 'flex',
          alignItems: 'center'
        }}>
          Interview<span style={{ color: '#f43f5e' }}>IQ</span>
        </h2>
      )}
    </div>
  );
};

export default Logo;