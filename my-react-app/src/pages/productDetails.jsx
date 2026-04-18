import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div style={{ padding: '100px', textAlign: 'center', fontWeight: '400' }}>LOADING...</div>;

  // --- LOGICA TAGLIE DAL DATABASE ---
  // Trasformiamo la stringa "S,M,L" in un array ['S', 'M', 'L']
  const sizes = product.sizes ? product.sizes.split(',').map(s => s.trim()) : [];
  const hasSizes = sizes.length > 0;

  // --- LOGICA CATEGORIE PER IL TESTO ---
  const name = product.name?.toLowerCase() || '';
  const description = product.description?.toLowerCase() || '';
  const category = product.category?.toLowerCase() || '';
  const fullText = `${name} ${description} ${category}`;

  const isShoes = fullText.includes('scarpe') || fullText.includes('shoes');
  const isAccessory = fullText.includes('borsa') || fullText.includes('bag') || fullText.includes('accessori');

  // Controllo Stock
  const isSoldOut = product.stock === 0 || product.stock === "0";

  return (
    <div style={{ 
      display: 'flex', 
      flexWrap: 'wrap', 
      minHeight: '100vh', 
      backgroundColor: '#dcd0ff', // Il tuo sfondo lilla mantenuto
      paddingTop: '80px',
      paddingLeft: '5%', 
      paddingRight: '5%',
      filter: isSoldOut ? 'grayscale(0.5)' : 'none'
    }}>
      
      {/* COLONNA SINISTRA: Immagine */}
      <div style={{ 
        flex: '1 1 500px', 
        maxWidth: '550px', 
        border: '1px solid #000', 
        height: 'fit-content',
        position: 'relative',
        backgroundColor: '#fff'
      }}>
        {isSoldOut && (
          <div style={{
            position: 'absolute', top: '20px', left: '20px',
            backgroundColor: '#000', color: '#fff', padding: '5px 15px',
            fontWeight: '400', textTransform: 'uppercase', zIndex: 2
          }}>
            Sold Out
          </div>
        )}
        <img 
          src={product.image_url || "/foto_abito.png"} 
          alt={product.name} 
          style={{ width: '100%', height: 'auto', display: 'block', opacity: isSoldOut ? 0.6 : 1 }} 
        />
      </div>

      {/* COLONNA DESTRA: Dettagli */}
      <div style={{ 
        flex: '1 1 400px', 
        padding: '0 60px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px'
      }}>
        <nav style={{ fontSize: '0.7rem', fontWeight: '400', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Home / {product.category} / {product.name}
        </nav>

        <h1 style={{ fontSize: '2.5rem', fontWeight: '400', textTransform: 'uppercase', margin: 0 }}>
          {product.name}
        </h1>

        <p style={{ fontSize: '1.2rem', fontWeight: '300' }}>
          {product.price}€
        </p>

        <p style={{ lineHeight: '1.6', fontSize: '0.9rem', fontWeight: '300', color: '#333' }}>
          {product.description}
        </p>

        {/* SEZIONE TAGLIE: Appare solo se il campo 'sizes' nel DB non è vuoto */}
        {hasSizes && (
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ fontWeight: '400', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '10px' }}>
              Select {isShoes ? 'Shoe Size' : 'Size'}
            </h4>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {sizes.map((size) => (
                <button
                  key={size}
                  disabled={isSoldOut}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: '8px 16px',
                    border: '1px solid #000',
                    backgroundColor: selectedSize === size ? '#000' : '#fff',
                    color: selectedSize === size ? '#fff' : '#000',
                    fontWeight: '400',
                    fontSize: '0.8rem',
                    cursor: isSoldOut ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* BOTTONE AGGIUNGI AL CARRELLO */}
        <motion.button
          whileHover={!isSoldOut && (isAccessory || selectedSize || !hasSizes) ? { backgroundColor: '#000', color: '#fff' } : {}}
          onClick={() => {
            if (isSoldOut) return;
            // Se ci sono taglie ma non ne ha scelta una, blocca
            if (hasSizes && !selectedSize) {
              alert("Please select a size!");
              return;
            }
            onAddToCart({ 
              ...product, 
              size: hasSizes ? selectedSize : 'OS' 
            });
          }}
          style={{
            marginTop: '20px',
            backgroundColor: isSoldOut ? '#ccc' : (selectedSize || !hasSizes ? '#000' : '#fff'), 
            color: isSoldOut ? '#999' : (selectedSize || !hasSizes ? '#fff' : '#000'),
            border: '1px solid #000',
            padding: '12px 40px',
            width: '100%',
            fontSize: '0.8rem',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            cursor: isSoldOut ? 'not-allowed' : 'pointer',
          }}
        >
          {isSoldOut ? 'Sold Out' : (hasSizes && !selectedSize ? 'Select a size' : 'Add to Bag')}
        </motion.button>

        {/* INFO EXTRA */}
        <div style={{ marginTop: '40px', borderTop: '1px solid #000', paddingTop: '20px' }}>
          <details style={{ cursor: 'pointer', fontSize: '0.8rem', marginBottom: '10px' }}>
            <summary style={{ fontWeight: '400' }}>SHIPPING INFO</summary>
            <p style={{ padding: '10px 0' }}>Consegna gratuita per ordini sopra i 100€.</p>
          </details>
          <details style={{ cursor: 'pointer', fontSize: '0.8rem' }}>
            <summary style={{ fontWeight: '400' }}>FABRIC & CARE</summary>
            <p style={{ padding: '10px 0' }}>Lavare a freddo per preservare i colori.</p>
          </details>
        </div>  
      </div>
    </div>
  );
};

export default ProductDetail;