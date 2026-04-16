import React, { useState } from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const [isSelectingSize, setIsSelectingSize] = useState(false);
  
  // Verifichiamo se il prodotto è esaurito
  const isSoldOut = product.stock === 0 || product.stock === "0";

  const getSizes = () => {
    const name = product.name?.toLowerCase() || '';
    const description = product.description?.toLowerCase() || '';
    const category = product.category?.toLowerCase() || '';
    const fullText = `${name} ${description} ${category}`;

    if (fullText.includes('scarpe') || fullText.includes('shoes')) {
      return ['37', '38', '39', '40', '41'];
    }
    if (fullText.includes('borsa') || fullText.includes('borse') || fullText.includes('bag') || fullText.includes('accessori')) {
      return []; 
    }
    return ['S', 'M', 'L', 'XL'];
  };

  const sizes = getSizes();

  const handleAddClick = (e) => {
    e.preventDefault();
    if (isSoldOut) return; // Non fa nulla se è sold out
    if (sizes.length === 0) {
      onAddToCart({ ...product, size: 'OS' });
      return;
    }
    setIsSelectingSize(true);
  };

  const selectSizeAndAdd = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart({ ...product, size: size });
    setIsSelectingSize(false);
  };

  return (
    <div className="product-card" style={{ 
      border: '4px solid #000', 
      backgroundColor: '#fff', 
      width: '100%',
      position: 'relative',
      minHeight: '520px',
      // Se è sold out, possiamo rendere l'intera card leggermente opaca o lasciarla vivida per stile
      filter: isSoldOut ? 'grayscale(0.5)' : 'none'
    }}>
      
      {/* BADGE SOLD OUT GIGANTE */}
      {isSoldOut && (
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '-10px',
          backgroundColor: '#ff4d4d', // Rosso acceso
          color: '#fff',
          padding: '10px 20px',
          fontWeight: '900',
          fontSize: '1.5rem',
          transform: 'rotate(-15deg)',
          zIndex: 10,
          border: '3px solid #000',
          textTransform: 'uppercase',
          pointerEvents: 'none'
        }}>
          Sold Out 🍌
        </div>
      )}

      <div style={{ borderBottom: '4px solid #000', overflow: 'hidden', height: '350px', position: 'relative' }}>
        <img 
          src={product.image_url || "/foto_abito.png"} 
          alt={product.name} 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            opacity: isSoldOut ? 0.6 : 1 
          }} 
        />
      </div>

      <div style={{ padding: '15px', textAlign: 'center' }}>
        <h3 style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '1rem', margin: '0 0 10px 0', height: '2.4rem', overflow: 'hidden' }}>
          {product.name}
        </h3>

        {!isSelectingSize ? (
          <>
            <p style={{ fontWeight: '900', fontSize: '1.2rem', margin: '0 0 15px 0' }}>{product.price}€</p>
            <button 
              onClick={handleAddClick}
              disabled={isSoldOut}
              style={{
                width: '100%', 
                backgroundColor: isSoldOut ? '#ccc' : '#000', 
                color: isSoldOut ? '#666' : '#fff',
                border: 'none', 
                padding: '12px', 
                fontWeight: '900',
                cursor: isSoldOut ? 'not-allowed' : 'pointer', 
                textTransform: 'uppercase',
                border: isSoldOut ? '3px solid #666' : 'none'
              }}
            >
              {isSoldOut ? 'Out of Stock' : (sizes.length === 0 ? 'Add to Bag' : 'Select Size')}
            </button>
          </>
        ) : (
          <div style={{ animation: 'fadeIn 0.2s' }}>
            <p style={{ fontSize: '0.7rem', fontWeight: '900', marginBottom: '10px', textTransform: 'uppercase' }}>
              Select Size:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: sizes.length > 4 ? 'repeat(3, 1fr)' : '1fr 1fr', gap: '5px' }}>
              {sizes.map(size => (
                <button 
                  key={size}
                  onClick={(e) => selectSizeAndAdd(e, size)}
                  style={{
                    padding: '8px', border: '3px solid #000',
                    backgroundColor: '#f6e05e', fontWeight: '900',
                    cursor: 'pointer',
                    boxShadow: '2px 2px 0px #000'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setIsSelectingSize(false)}
              style={{ marginTop: '10px', background: 'none', border: 'none', textDecoration: 'underline', fontSize: '0.7rem', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;