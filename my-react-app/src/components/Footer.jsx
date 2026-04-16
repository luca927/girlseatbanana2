import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Grazie! Ti invieremo le news a: ${email}`);
    // Qui in futuro collegheremo il database
  };

  // ... mantieni gli import e lo state

  const footerStyle = {
    backgroundColor: '#fff',
    borderTop: '5px solid #000', // Bordo più spesso
    padding: '80px 5%',
    marginTop: 'auto',
    position: 'relative',
    overflow: 'hidden'
  };

  const inputStyle = {
    padding: '12px',
    border: '3px solid #000',
    fontSize: '1rem',
    fontWeight: '900', // Più bold
    outline: 'none',
    width: '100%',
    backgroundColor: '#fff',
    boxShadow: '4px 4px 0px #000', // Ombra solida tipica Lazy Oaf
    marginBottom: '10px'
  };

  const buttonStyle = {
    backgroundColor: '#000',
    color: '#fff',
    border: '3px solid #000',
    padding: '15px 30px',
    fontWeight: '900',
    textTransform: 'uppercase',
    cursor: 'pointer',
    fontSize: '1.2rem',
    boxShadow: '6px 6px 0px #f6e05e', // Ombra gialla banana!
    transition: 'all 0.2s ease',
    marginTop: '10px'
  };

  return (
    <footer style={footerStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* TOP SECTION: TITOLO E SOCIAL AI LATI OPPOSTI */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px', marginBottom: '60px' }}>
          
          <div>
            <h2 style={{ textTransform: 'uppercase', fontWeight: '900', fontSize: '3.5rem', margin: 0, lineHeight: '0.9', letterSpacing: '-2px' }}>
              JOIN THE <br /> <span style={{ color: '#f7de4e' }}>BANANA</span> <br /> CLUB
            </h2>
            <p style={{ fontWeight: '900', marginTop: '15px', fontSize: '1.1rem' }}>
              Get 10% off your first order! 🍌
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: '900', textTransform: 'uppercase', marginBottom: '15px' }}>Follow our world</p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'flex-end' }}>
              {/* INSTAGRAM */}
              <a href="https://www.instagram.com/girlseatbanana/" target="_blank" rel="noreferrer" 
                 style={{ border: '3px solid #000', padding: '10px', display: 'flex', boxShadow: '4px 4px 0px #000' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              {/* FACEBOOK */}
              <a href="https://www.facebook.com/girlseatbanana" target="_blank" rel="noreferrer"
                 style={{ border: '3px solid #000', padding: '10px', display: 'flex', boxShadow: '4px 4px 0px #000' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>
        </div>

        {/* FORM NEWSLETTER */}
        <form onSubmit={handleSubmit} style={{ maxWidth: '600px' }}>
          <input type="email" placeholder="YOUR EMAIL" style={inputStyle} required onChange={(e) => setEmail(e.target.value)} />
          <div style={{ display: 'flex', gap: '15px' }}>
            <input type="date" style={inputStyle} />
            <select style={inputStyle}>
              <option value="">GENDER</option>
              <option value="men">MEN</option>
              <option value="women">WOMEN</option>
              <option value="non-binary">NON-BINARY</option>
            </select>
          </div>
          <button type="submit" style={buttonStyle}
                  onMouseEnter={(e) => e.target.style.transform = 'translate(-2px, -2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translate(0, 0)'}>
            SUBSCRIBE NOW
          </button>
        </form>

        <div style={{ marginTop: '80px', paddingTop: '20px', borderTop: '2px solid #000', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', fontWeight: '900', textTransform: 'uppercase' }}>
          <span>© 2026 (NOT ONLY) GIRL EAT BANANA</span>
          <span>Terms & Privacy</span>
        </div>
      </div>

      {/* BANANA DECORATIVA SULLO SFONDO */}
      <div style={{ position: 'absolute', right: '-20px', bottom: '20px', fontSize: '8rem', opacity: '0.1', pointerEvents: 'none', transform: 'rotate(15deg)' }}>🍌</div>
    </footer>
  );
}

  export default Footer;