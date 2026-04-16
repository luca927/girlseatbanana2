import React from 'react';
import { motion } from 'framer-motion';

const LookSection = ({ looksData = [] }) => {
  return (
    <section style={{ 
      padding: '60px 0', 
      backgroundColor: 'var(--accent-2)', // IL VIOLA TORNA QUI
      overflow: 'hidden'
    }}>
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
        Our Looks
      </h2>

      {/* Usiamo la classe horizontal-scroll per la coerenza */}
      <div className="horizontal-scroll" style={{ paddingBottom: '30px' }}>
        {looksData.map((look) => (
          <motion.div 
            key={look.id}
            whileHover={{ y: -10, boxShadow: '10px 10px 0px #000' }}
            className="scroll-item"
            style={{ 
              height: '500px', 
              border: '4px solid #000', // Bordo della card
              position: 'relative',
              cursor: 'pointer',
              backgroundColor: '#fff',
              overflow: 'hidden'
            }}
          >
            <img 
              src={look.image} 
              alt={look.title}
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://placehold.co/400x600/000000/FFFFFF/png?text=LOOK+COMING+SOON";
              }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />

            <div style={{ 
              position: 'absolute', 
              bottom: '20px', 
              left: '20px', 
              backgroundColor: 'var(--accent)', 
              color: '#000', 
              padding: '10px 15px', 
              fontWeight: '900',
              textTransform: 'uppercase',
              border: '3px solid #000',
              boxShadow: '4px 4px 0px #000'
            }}>
              {look.title}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default LookSection;