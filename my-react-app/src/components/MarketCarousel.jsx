import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const MarketCarousel = ({ markets }) => {
  const carouselRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (direction) => {
    const container = carouselRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -500 : 500;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // 1. STILE BASE DELLE FRECCE (Cattivo e Brutalista)
  const arrowBaseStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    border: '3px solid #000',
    background: '#fff',
    fontSize: '32px',
    cursor: 'pointer',
    padding: '10px 15px',
    fontWeight: 'bold',
    zIndex: 10,
    boxShadow: '4px 4px 0px #000',
    transition: '0.2s'
  };

  // 2. POSIZIONI SPECIFICHE
  const leftArrowStyle = { ...arrowBaseStyle, left: '10px' };
  const rightArrowStyle = { ...arrowBaseStyle, right: '10px' };

  return (
    <div style={{ padding: '40px 0', backgroundColor: 'var(--accent)', borderTop: '4px solid #000' }}>
      
      {/* HEADER: Solo il titolo */}
      <div style={{ padding: '0 40px', marginBottom: '30px' }}>
        <h2 className="market-title" style={{ margin: 0 }}>Mercatini (2015-2024)</h2>
      </div>

      {/* CONTENITORE RELATIVE: Necessario per le frecce absolute */}
      <div style={{ position: 'relative', width: '100%' }}>
        
        {/* FRECCIA SINISTRA */}
        <button 
          onClick={() => scroll('left')} 
          style={leftArrowStyle}
          onMouseEnter={(e) => {e.currentTarget.style.transform = 'translateY(-50%) translate(-2px, -2px)'; e.currentTarget.style.boxShadow = '6px 6px 0px #000';}}
          onMouseLeave={(e) => {e.currentTarget.style.transform = 'translateY(-50%)'; e.currentTarget.style.boxShadow = '4px 4px 0px #000';}}
        >
          ‹
        </button>

        {/* BINARIO SCORREVOLE */}
        <div 
          ref={carouselRef} 
          className="hide-scrollbar" 
          style={{ 
            display: 'flex', 
            gap: '30px', 
            overflowX: 'auto', 
            overflowY: 'hidden',
            scrollSnapType: 'x mandatory',
            padding: '20px 40px', // Aumentato padding per non far coprire le card dalle frecce
            width: '100%',
            alignItems: 'stretch' 
          }}
        >
          {markets.map(m => (
            <div 
              key={m.id} 
              onClick={() => navigate(`/markets/${m.id}`)}
              className="card"
              style={{ 
                minWidth: '450px', 
                flexShrink: 0, 
                cursor: 'pointer', 
                border: '3px solid #000', 
                backgroundColor: '#fff',
                scrollSnapAlign: 'start',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '8px 8px 0px #000' // Ombra coordinata
              }}
            >
              <img 
                src={"/foto_abito.png"} 
                alt={m.name} 
                style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }} 
              />
              <div style={{ padding: '20px', borderTop: '3px solid #000' }}>
                <h3 style={{ margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '1.5rem' }}>{m.name}</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold', color: '#000' }}>
                  {m.date} <span style={{ color: 'violet' }}>●</span> {m.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* FRECCIA DESTRA */}
        <button 
          onClick={() => scroll('right')} 
          style={rightArrowStyle}
          onMouseEnter={(e) => {e.currentTarget.style.transform = 'translateY(-50%) translate(-2px, -2px)'; e.currentTarget.style.boxShadow = '6px 6px 0px #000';}}
          onMouseLeave={(e) => {e.currentTarget.style.transform = 'translateY(-50%)'; e.currentTarget.style.boxShadow = '4px 4px 0px #000';}}
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default MarketCarousel;