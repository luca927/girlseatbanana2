import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const MarketDetail = () => {
  // 1. Recuperiamo l'ID dall'URL (es. se l'URL è /markets/5, id sarà 5)
  const { id } = useParams(); 
  
  // 2. Stato per memorizzare i dati del mercatino che arriveranno da Laravel
  const [market, setMarket] = useState(null);

  // 3. Recupero i dati quando la pagina viene caricata
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/markets/${id}`)
      .then(res => res.json())
      .then(data => setMarket(data))
      .catch(err => console.error("Errore nel caricamento del dettaglio:", err));
  }, [id]);

  // 4. Se i dati non sono ancora arrivati, mostriamo un caricamento
  if (!market) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Caricamento in corso...</div>;
  }

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Helvetica, sans-serif' }}>
      <h1 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>{market.name}</h1>
      <p style={{ fontWeight: 'bold', color: '#666' }}>{market.location} — {market.date}</p>

      {/* 5. CARICAMENTO DELLA FOTO DI COPERTINA */}
      <div style={{ maxWidth: '800px', margin: '40px auto' }}>
        <img 
          src={"/foto_abito.png"} 
          alt={market.name} 
          style={{ 
            width: '100%', 
            height: 'auto', 
            border: '2px solid #000',
            boxShadow: '10px 10px 0px #000' // Stile "Lazy" squadrato
          }} 
          onError={(e) => { e.target.src = 'https://via.placeholder.com/800x500?text=Immagine+non+disponibile'; }}
        />
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left', lineHeight: '1.6' }}>
        <h3>Descrizione dell'evento</h3>
        <p>{market.description || "Nessuna descrizione disponibile per questo mercatino."}</p>
      </div>
    </div>
  );
};

export default MarketDetail;