import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import fondamentale per i link

const ProductCard = ({ product, onAddToCart }) => {
  const [isSelectingSize, setIsSelectingSize] = useState(false);
  const navigate = useNavigate(); // Inizializziamo il navigatore
  
  const isSoldOut = product.stock === 0 || product.stock === "0";

  // Funzione per navigare al dettaglio prodotto
  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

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
    e.stopPropagation(); // Impedisce di andare alla pagina prodotto quando clicchi il tasto
    if (isSoldOut) return;
    if (sizes.length === 0) {
      onAddToCart({ ...product, size: 'OS' });
      return;
    }
    setIsSelectingSize(true);
  };

  const selectSizeAndAdd = (e, size) => {
    e.stopPropagation(); // Impedisce di andare alla pagina prodotto quando scegli la taglia
    onAddToCart({ ...product, size: size });
    setIsSelectingSize(false);
  };

  return (
    <div 
      className="product-card" 
      onClick={handleCardClick} // La card ora è tutta cliccabile
      style={{ 
        border: '1px solid #000', 
        backgroundColor: '#fff', 
        width: '100%',
        position: 'relative',
        cursor: 'pointer',
        filter: isSoldOut ? 'grayscale(0.5)' : 'none',
        transition: 'transform 0.2s ease'
      }}
    >
      
      {/* Badge Sold Out: più sottile e pulito */}
      {isSoldOut && (
        <div style={{
          position: 'absolute',
          top: '15px',
          left: '15px',
          backgroundColor: '#000',
          color: '#fff',
          padding: '5px 10px',
          fontWeight: '400',
          fontSize: '0.7rem',
          zIndex: 10,
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          Sold Out
        </div>
      )}

      <div style={{ borderBottom: '1px solid #000', overflow: 'hidden', height: '400px', position: 'relative' }}>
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

      <div style={{ padding: '12px', textAlign: 'left' }}>
        <h3 style={{
          textTransform: 'uppercase', 
          fontWeight: '400', 
          fontSize: '0.85rem', 
          letterSpacing: '0.5px',
          margin: '0 0 5px 0'
        }}>
          {product.name}
        </h3>

        {!isSelectingSize ? (
          <>
            <p style={{ fontWeight: '300', fontSize: '0.9rem', margin: '0 0 15px 0' }}>{product.price}€</p>
            <button 
              onClick={handleAddClick}
              disabled={isSoldOut}
              style={{
                width: '100%', 
                backgroundColor: isSoldOut ? 'transparent' : '#000', 
                color: isSoldOut ? '#ccc' : '#fff',
                padding: '10px', 
                fontWeight: '400',
                fontSize: '0.75rem',
                cursor: isSoldOut ? 'not-allowed' : 'pointer', 
                textTransform: 'uppercase',
                border: isSoldOut ? '1px solid #ccc' : '1px solid #000',
                letterSpacing: '1px'
              }}
            >
              {isSoldOut ? 'Out of Stock' : (sizes.length === 0 ? 'Add to Bag' : 'Select Size')}
            </button>
          </>
        ) : (
          <div style={{ animation: 'fadeIn 0.2s' }}>
            <p style={{ fontSize: '0.65rem', fontWeight: '400', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Select Size:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: sizes.length > 4 ? 'repeat(4, 1fr)' : 'repeat(4, 1fr)', gap: '4px' }}>
              {sizes.map(size => (
                <button 
                  key={size}
                  onClick={(e) => selectSizeAndAdd(e, size)}
                  style={{
                    padding: '6px 0', border: '1px solid #000',
                    backgroundColor: '#fff', fontWeight: '400',
                    fontSize: '0.7rem',
                    cursor: 'pointer'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsSelectingSize(false); }}
              style={{ marginTop: '8px', background: 'none', border: 'none', textDecoration: 'underline', fontSize: '0.6rem', cursor: 'pointer' }}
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