import React, { useRef } from 'react';
import ProductCard from './ProductCard'; // Assicurati che l'export in ProductCard sia "default"

const ProductCarousel = ({ products, title, onAddToCart }) => {
  const carouselRef = useRef(null);

  const scroll = (direction) => {
    const container = carouselRef.current;
    if (!container) return;
    const scrollAmount = direction === 'left' ? -340 : 340; 
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  if (!products || products.length === 0) {
    return <p style={{ textAlign: 'center', fontWeight: '900', color: '#fff' }}>LOADING BANANAS...</p>;
  }

  const arrowStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: 'white',
    border: '3px solid black',
    width: '50px',
    height: '50px',
    cursor: 'pointer',
    zIndex: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '24px',
    fontWeight: '900',
    boxShadow: '4px 4px 0px #000',
    transition: '0.2s'
  };

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      
      {/* TITOLO: Stile Brutalista coerente */}
      <div style={{ padding: '0 5%', marginBottom: '20px' }}>
        <h2 style={{ 
          backgroundColor: '#fff', 
          display: 'inline-block', 
          padding: '10px 20px', 
          border: '3px solid #000', 
          textTransform: 'uppercase', 
          fontWeight: '900',
          transform: 'rotate(-1deg)'
        }}>
          {title || "Featured Collection"}
        </h2>
      </div>

      <div style={{ position: 'relative' }}>
        {/* FRECCE */}
        <button 
          onClick={() => scroll('left')} 
          style={{ ...arrowStyle, left: '20px' }}
          className="arrow-hover"
        >‹</button>

        {/* BINARIO SCORREVOLE: Usa la classe horizontal-scroll del tuo CSS */}
        <div 
          ref={carouselRef}
          className="horizontal-scroll"
          style={{ padding: '20px 5%' }} 
        >
          {products.map(p => (
            <div key={p.id} className="scroll-item">
              <ProductCard product={p} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>

        <button 
          onClick={() => scroll('right')} 
          style={{ ...arrowStyle, right: '20px' }}
          className="arrow-hover"
        >›</button>
      </div>
    </div>
  );
};

export default ProductCarousel;