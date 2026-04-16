import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const CategoryGrid = () => {
  const navigate = useNavigate();
  
  const categories = [
    { name: 'T-Shirts', path: 't-shirts', img: '/img/tshirt-cat.jpg' },
    { name: 'Pantaloni', path: 'pantaloni', img: '/img/pants-cat.jpg' },
    { name: 'Gonne', path: 'gonne', img: '/img/skirts-cat.jpg' },
    { name: 'Borse', path: 'borse', img: '/img/acc-cat.jpg' }
  ];

  return (
    <div>
      <h2 style={{ 
         marginLeft: '5%', 
        backgroundColor: '#fff', 
        color: '#000', 
        padding: '10px 20px',
        display: 'inline-block',
        textTransform: 'uppercase',
        fontWeight: '900',
        transform: 'rotate(-1deg)',
        marginBottom: '40px'
      }}>
        Sfoglia per Categoria
      </h2>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '20px' 
      }}>
        {categories.map((cat) => (
          <motion.div
            key={cat.name}
            whileHover={{ scale: 0.98 }}
            onClick={() => navigate(`/category/${cat.path}`)}
            style={{ 
              height: '400px', 
              border: '4px solid #000', 
              position: 'relative', 
              cursor: 'pointer',
              overflow: 'hidden',
              backgroundColor: '#eee'
            }}
          >
            <img 
                src={cat.img} 
                alt={cat.name}
                // Se la tua immagine locale non esiste, prova questo servizio alternativo
                onError={(e) => {
                    e.target.onerror = null; // Evita loop infiniti
                    e.target.src = `https://placehold.co/400x500/000000/FFFFFF?text=${cat.name}`;
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
            <div style={{ 
              position: 'absolute', 
              bottom: '20px', 
              right: '20px',
              backgroundColor: '#fff',
              border: '3px solid #000',
              padding: '15px 25px',
              fontSize: '1.5rem',
              fontWeight: '900',
              textTransform: 'uppercase',
              boxShadow: '8px 8px 0px #000',
            }}>
              {cat.name}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;