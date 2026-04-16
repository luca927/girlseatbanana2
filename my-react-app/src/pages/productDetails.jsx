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

  if (!product) return <div style={{ padding: '100px', textAlign: 'center', fontWeight: '900' }}>LOADING...</div>;

  // Definiamo se il prodotto ha bisogno di taglie basandoci sulla categoria
  const isAccessory = product.category === 'Borse' || product.category === 'Accessori';

  return (
    <div style={{ 
      display: 'flex', 
      flexWrap: 'wrap', 
      minHeight: '100vh', 
      backgroundColor: '#aa3bff',
      paddingTop: '80px',
      paddingLeft: '5%', 
      paddingRight: '5%', 
    }}>
      
      {/* COLONNA SINISTRA: Immagine */}
      <div style={{ 
        flex: '1 1 500px', 
        maxWidth: '550px', 
        border: '3px solid #000',
        height: 'fit-content' 
      }}>
        <img 
          src={product.image_url || "/foto_abito.png"} 
          alt={product.name} 
          onError={(e) => {
            e.target.src = "/foto_abito.png";
          }}
          style={{ width: '100%', height: '500px', objectFit: 'cover', display: 'block' }} 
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
        <nav style={{ fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px' }}>
          Home / {product.category} / {product.name}
        </nav>

        <h1 style={{ 
          fontSize: '3.5rem', 
          fontWeight: '900', 
          textTransform: 'uppercase', 
          lineHeight: '0.9',
          margin: 0 
        }}>
          {product.name}
        </h1>

        <p style={{ fontSize: '2rem', fontWeight: '900', color: '#000' }}>
          {product.price}€
        </p>

        <p style={{ lineHeight: '1.6', fontSize: '1.1rem', fontWeight: '500' }}>
          {product.description || "Un capo iconico della nostra collezione, realizzato con materiali eco-friendly e un design che non passa inosservato."}
        </p>

        {/* SEZIONE TAGLIE: Scompare se è una Borsa o Accessorio */}
        {!isAccessory && (
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ fontWeight: '900', textTransform: 'uppercase' }}>Select Size</h4>
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: '10px 20px',
                    border: '2px solid #000',
                    backgroundColor: selectedSize === size ? '#000' : '#fff',
                    color: selectedSize === size ? '#fff' : '#000',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* BOTTONE AGGIUNGI AL CARRELLO INTELLIGENTE */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            // Se serve la taglia ma non è selezionata, blocchiamo
            if (!isAccessory && !selectedSize) {
              alert("Per favore, seleziona una taglia!");
              return;
            }

            // Inviamo al carrello: taglia scelta per i vestiti, "Unica" per borse/accessori
            onAddToCart({ 
              ...product, 
              size: !isAccessory ? selectedSize : 'Unica' 
            });
          }}
          style={{
            marginTop: '20px',
            // Giallo se è borsa (sempre pronta) o se la taglia è scelta
            backgroundColor: (isAccessory || selectedSize) ? 'yellow' : '#eee', 
            color: '#000',
            border: '3px solid #000',
            padding: '12px 24px',
            width: 'fit-content',
            fontSize: '1.1rem',
            fontWeight: '900',
            textTransform: 'uppercase',
            cursor: (isAccessory || selectedSize) ? 'pointer' : 'not-allowed',
            boxShadow: (isAccessory || selectedSize) ? '5px 5px 0px #000' : 'none'
          }}
        >
          {(isAccessory || selectedSize) ? 'Add to Bag' : 'Select a size'}
        </motion.button>

        <div style={{ marginTop: '40px', borderTop: '2px solid #eee', paddingTop: '20px' }}>
          <details style={{ cursor: 'pointer', fontWeight: 'bold', marginBottom: '10px' }}>
            <summary>SHIPPING INFO</summary>
            <p style={{ fontWeight: 'normal', paddingTop: '10px' }}>Consegna gratuita in 3-5 giorni lavorativi per ordini sopra i 100€.</p>
          </details>
          <details style={{ cursor: 'pointer', fontWeight: 'bold' }}>
            <summary>FABRIC & CARE</summary>
            <p style={{ fontWeight: 'normal', paddingTop: '10px' }}>100% Organic Cotton. Lavare a rovescio a 30°C.</p>
          </details>
        </div>  
      </div>
    </div>
  );
};

export default ProductDetail;