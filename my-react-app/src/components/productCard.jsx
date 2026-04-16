import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  const handleNavigation = (e) => {
    e.preventDefault();
    navigate(`/product/${product.id}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, boxShadow: "10px 10px 0px #000" }} // Ombra più spessa
      style={{
        border: '4px solid #000', // Bordo brutale
        backgroundColor: '#fff',
        width: '100%', 
        height: '100%', 
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <div 
        onClick={handleNavigation} 
        style={{ cursor: 'pointer', flex: 1 }}
      >
        <div style={{ overflow: 'hidden', height: '350px', borderBottom: '4px solid #000' }}>
          <motion.img 
            src={product.image_url || "/foto_abito.png"} 
            alt={product.name}
            onError={(e) => { e.target.src = "https://placehold.co/400x600/000000/FFFFFF/png?text=NO+IMAGE"; }} 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        
        <div style={{ padding: '15px', textAlign: 'center', backgroundColor: '#fff' }}>
          <h3 style={{ textTransform: 'uppercase', fontSize: '1rem', margin: 0, fontWeight: '900', color: '#000' }}>
            {product.name}
          </h3>
          <p style={{ fontWeight: '900', fontSize: '1.3rem', margin: '5px 0', color: '#000' }}>
            {product.price}€
          </p>
        </div>
      </div>
      
      <div style={{ padding: '0 15px 15px 15px', backgroundColor: '#fff' }}>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          whileHover={{ backgroundColor: 'var(--accent)', color: '#000' }} 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          style={{ 
            padding: '12px', 
            backgroundColor: '#000', 
            color: '#fff', 
            border: '3px solid #000',
            fontWeight: '900',
            textTransform: 'uppercase',
            width: '100%',
            cursor: 'pointer',
            transition: '0.2s'
          }}
        >
          Add to Bag
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;