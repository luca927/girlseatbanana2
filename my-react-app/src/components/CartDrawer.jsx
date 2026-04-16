import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cart, onRemove }) => {
  const totalPrice = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay scuro */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
              backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 999,
              backdropFilter: 'blur(4px)' // Un tocco moderno che ci sta sempre
            }}
          />

          {/* Il Carrello */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed', right: 0, top: 0, width: '400px', height: '100%',
              backgroundColor: '#fff', // <--- AGGIUNTO QUESTO: ORA NON È PIÙ TRASPARENTE
              borderLeft: '5px solid #000', 
              zIndex: 1000,
              display: 'flex', 
              flexDirection: 'column', 
              padding: '30px',
              color: '#000', // Forza il testo nero
              boxShadow: '-10px 0px 30px rgba(0,0,0,0.2)'
            }}
          >
            {/* Header del carrello */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h2 style={{ textTransform: 'uppercase', fontWeight: '900', margin: 0, fontSize: '1.8rem' }}>
                Shopping Bag
              </h2>
              <button 
                onClick={onClose} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <X size={35} strokeWidth={3} />
              </button>
            </div>

            {/* Lista Prodotti */}
            <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', paddingRight: '5px' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '100px' }}>
                   <span style={{ fontSize: '4rem' }}>🍌</span>
                   <p style={{ fontWeight: '900', marginTop: '20px', textTransform: 'uppercase' }}>Your bag is empty!</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} style={{ 
                    display: 'flex', gap: '15px', marginBottom: '20px', 
                    paddingBottom: '15px', borderBottom: '3px solid #000' // Bordo più spesso
                  }}>
                    <img 
                      src={item.image_url || "/foto_abito.png"} 
                      alt={item.name} 
                      onError={(e) => { e.target.src = "/foto_abito.png"; }}
                      style={{ width: '90px', height: '120px', objectFit: 'cover', border: '3px solid #000' }} 
                    />
                    
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: '0 0 5px 0', textTransform: 'uppercase', fontWeight: '900', fontSize: '1rem' }}>
                        {item.name}
                      </h4>
                      
                      <p style={{ margin: '0 0 8px 0', fontSize: '0.8rem', fontWeight: '800', backgroundColor: '#eee', display: 'inline-block', padding: '2px 8px' }}>
                        SIZE: {item.size || 'N/A'}
                      </p>

                      <p style={{ fontWeight: '900', fontSize: '1.2rem', margin: 0 }}>{item.price}€</p>
                    </div>
                    
                    <button 
                      onClick={() => onRemove(index)} 
                      style={{ background: 'none', border: 'none', cursor: 'pointer', alignSelf: 'flex-start' }}
                    >
                      <Trash2 size={22} color="#000" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Carrello (Totale e Checkout) */}
            {cart.length > 0 && (
              <div style={{ borderTop: '5px solid #000', paddingTop: '20px', marginTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: '900', marginBottom: '20px' }}>
                  <span>TOTAL:</span>
                  <span>{totalPrice.toFixed(2)}€</span>
                </div>
                
                <button style={{
                  width: '100%', 
                  backgroundColor: 'var(--yellow, #f6e05e)', // Usa il giallo banana
                  color: '#000',
                  border: '4px solid #000', 
                  padding: '18px', 
                  fontWeight: '900',
                  fontSize: '1.3rem', 
                  cursor: 'pointer', 
                  boxShadow: '6px 6px 0px #000',
                  textTransform: 'uppercase',
                  transition: '0.1s'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translate(-2px, -2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translate(0, 0)'}
                >
                  CHECKOUT NOW
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;