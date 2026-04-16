import React from 'react';
import { Link } from 'react-router-dom';

// Passiamo "cartCount" come prop (proprietà)
const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <nav style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 100, 
      backgroundColor: '#fff', 
      borderBottom: '4px solid #000', // Bordo un po' più spesso per lo stile bold
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '10px 40px',
      height: '100px' // Altezza fissa per gestire bene il logo da 80px
    }}>

      {/* 1. GRUPPO SINISTRA: LOGO + NOME (Tutto cliccabile) */}
      <Link to="/" style={{ 
        textDecoration: 'none', 
        color: '#000', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '15px', 
        flex: 1 
      }}>
        <img src="/logo_banana.png" alt="Logo" style={{ height: '80px', display: 'block' }} />
        <div style={{ 
          fontSize: '20px', 
          fontWeight: '900', 
          letterSpacing: '-1px', 
          lineHeight: '1',
          textTransform: 'uppercase'
        }}>
          (NOT ONLY)<br/>GIRLS EAT BANANA
        </div>
      </Link> {/* Chiusura corretta del Link Home */}

      {/* 2. GRUPPO CENTRO: MENU */}
      <div style={{ 
        display: 'flex', 
        gap: '40px', 
        fontWeight: '900', 
        textTransform: 'uppercase', 
        fontSize: '15px',
        flex: 1,
        justifyContent: 'center'
      }}>
        <Link to="/new" style={{ textDecoration: 'none', color: '#000' }}>
          <span className="nav-link" style={{ cursor: 'pointer' }}>New</span>
        </Link>
        
        <Link to="/category/women" style={{ textDecoration: 'none', color: '#000' }}>
          <span className="nav-link" style={{ cursor: 'pointer' }}>Women</span>
        </Link>
        
        <Link to="category/men" style={{ textDecoration: 'none', color: '#000' }}>
          <span className="nav-link" style={{ cursor: 'pointer' }}>Men</span>
        </Link>
      </div>

      {/* 3. GRUPPO DESTRA: CARRELLO */}
      <div onClick={onCartClick} style={{ 
        flex: 1, 
        display: 'flex', 
        justifyContent: 'flex-end',
        position: 'relative', 
        cursor: 'pointer', 
        fontWeight: '900' 
      }}>
        BAG ({cartCount})
        {cartCount > 0 && (
          <span style={{ 
            position: 'absolute', 
            top: '-10px', 
            right: '-15px', 
            backgroundColor: 'var(--accent, #f6e05e)', // Giallo Banana!
            color: '#000', 
            borderRadius: '0', // Quadrato per stile brutalista
            border: '2px solid #000',
            padding: '2px 6px', 
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            {cartCount}
          </span>
        )}
      </div>
    </nav>
  );
};
export default Navbar;