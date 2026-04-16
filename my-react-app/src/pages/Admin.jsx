import { useState, useEffect } from 'react';

const inputStyle = { padding: '10px', border: '2px solid #000', fontSize: '16px', width: '100%', marginBottom: '10px' };
const submitBtnStyle = { padding: '12px', backgroundColor: '#28a745', color: '#fff', border: 'none', fontWeight: 'bold', cursor: 'pointer', textTransform: 'uppercase' };

export default function Admin() {
    const [products, setProducts] = useState([]);
    const [markets, setMarkets] = useState([]);
    const [adminMode, setAdminMode] = useState('product');
    const [editingId, setEditingId] = useState(null); // Funziona per entrambi

    const [formData, setFormData] = useState({
        name: '', price: '', category: 'Donna', description: '', image_url: ''
    });

    const [marketData, setMarketData] = useState({
        name: '', location: '', date: '', cover_image: '', description: ''
    });

    const fetchData = () => {
        fetch('http://127.0.0.1:8000/api/products').then(res => res.json()).then(data => setProducts(data));
        fetch('http://127.0.0.1:8000/api/markets').then(res => res.json()).then(data => setMarkets(data));
    };

    useEffect(() => { fetchData(); }, []);

    // --- LOGICA PRODOTTI ---

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = editingId 
            ? `http://127.0.0.1:8000/api/products/${editingId}/` 
            : 'http://127.0.0.1:8000/api/products/';
        
        const method = editingId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            alert(editingId ? "Prodotto modificato!" : "Prodotto aggiunto!");
            setEditingId(null);
            setFormData({ name: '', price: '', category: 'Donna', description: '', image_url: '' });
            fetchData();
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm("Eliminare questo prodotto definitivamente?")) {
            await fetch(`http://127.0.0.1:8000/api/products/${id}`, { method: 'DELETE' });
            fetchData();
        }
    };

    const startEditProduct = (p) => {
        setEditingId(p.id);
        setAdminMode('product');
        setFormData({
            name: p.name,
            price: p.price,
            category: p.category || 'Donna',
            description: p.description || '',
            image_url: p.image_url || ''
        });
    };

    // --- LOGICA MERCATINI (GIÀ ESISTENTE) ---

    const handleMarketSubmit = async (e) => {
        e.preventDefault();
        const url = editingId ? `http://127.0.0.1:8000/api/markets/${editingId}` : 'http://127.0.0.1:8000/api/markets';
        const method = editingId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(marketData)
        });

        if (response.ok) {
            alert(editingId ? "Mercatino modificato!" : "Mercatino creato!");
            setEditingId(null);
            setMarketData({ name: '', location: '', date: '', cover_image: '', description: '' });
            fetchData();
        }
    };

    const deleteMarket = async (id) => {
        if (window.confirm("Eliminare questo mercatino?")) {
            await fetch(`http://127.0.0.1:8000/api/markets/${id}`, { method: 'DELETE' });
            fetchData();
        }
    };

    const startEditMarket = (m) => {
        setEditingId(m.id);
        setAdminMode('market');
        setMarketData({ name: m.name, location: m.location, date: m.date, cover_image: m.cover_image, description: m.description });
    };

    return (
        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            <h1>Dashboard Admin</h1>
            
            <div style={{ display: 'flex', gap: '50px', marginTop: '30px' }}>
                
                {/* SINISTRA: FORM DINAMICO */}
                <div style={{ flex: 1, backgroundColor: '#f4f4f4', padding: '20px', border: '2px solid #000' }}>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <button onClick={() => { setAdminMode('product'); setEditingId(null); }} style={{ flex: 1, padding: '10px', backgroundColor: adminMode === 'product' ? '#000' : '#fff', color: adminMode === 'product' ? '#fff' : '#000', cursor: 'pointer' }}>PRODOTTI</button>
                        <button onClick={() => { setAdminMode('market'); setEditingId(null); }} style={{ flex: 1, padding: '10px', backgroundColor: adminMode === 'market' ? '#000' : '#fff', color: adminMode === 'market' ? '#fff' : '#000', cursor: 'pointer' }}>MERCATINI</button>
                    </div>

                    <h2 style={{ fontSize: '1.2rem', marginBottom: '15px' }}>
                        {editingId ? '🔥 MODALITÀ MODIFICA' : '➕ AGGIUNGI NUOVO'}
                    </h2>

                    {adminMode === 'product' ? (
                        <form onSubmit={handleSubmit}>
                            <input type="text" placeholder="Nome Prodotto" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required style={inputStyle} />
                            <input type="number" placeholder="Prezzo" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required style={inputStyle} />
                            <input type="text" placeholder="URL Immagine" value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} style={inputStyle} />
                            <textarea placeholder="Descrizione" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{...inputStyle, height: '80px'}} />
                            <button type="submit" style={submitBtnStyle}>{editingId ? "SALVA MODIFICHE" : "PUBBLICA PRODOTTO"}</button>
                            {editingId && <button type="button" onClick={() => {setEditingId(null); setFormData({name:'', price:'', category:'Donna', description:'', image_url:''})}} style={{...submitBtnStyle, backgroundColor: '#666', marginTop: '10px', width: '100%'}}>ANNULLA</button>}
                        </form>
                    ) : (
                        <form onSubmit={handleMarketSubmit}>
                            <input type="text" placeholder="Nome Mercatino" value={marketData.name} onChange={e => setMarketData({...marketData, name: e.target.value})} required style={inputStyle} />
                            <input type="text" placeholder="Data" value={marketData.date} onChange={e => setMarketData({...marketData, date: e.target.value})} required style={inputStyle} />
                            <input type="text" placeholder="Luogo" value={marketData.location} onChange={e => setMarketData({...marketData, location: e.target.value})} required style={inputStyle} />
                            <input type="text" placeholder="Immagine" value={marketData.cover_image} onChange={e => setMarketData({...marketData, cover_image: e.target.value})} style={inputStyle} />
                            <textarea placeholder="Descrizione" value={marketData.description} onChange={e => setMarketData({...marketData, description: e.target.value})} style={{...inputStyle, height: '80px'}} />
                            <button type="submit" style={{...submitBtnStyle, backgroundColor: '#007bff'}}>{editingId ? "SALVA MODIFICHE" : "PUBBLICA MERCATINO"}</button>
                            {editingId && <button type="button" onClick={() => {setEditingId(null); setMarketData({name:'', location:'', date:'', cover_image:'', description:''})}} style={{...submitBtnStyle, backgroundColor: '#666', marginTop: '10px', width: '100%'}}>ANNULLA</button>}
                        </form>
                    )}
                </div>

                {/* DESTRA: LISTE DI GESTIONE */}
                <div style={{ flex: 1, overflowY: 'auto', maxHeight: '80vh' }}>
                    <h3>Gestione Contenuti</h3>
                    
                    <div style={{ marginBottom: '30px' }}>
                        <h4>Prodotti ({products.length})</h4>
                        {products.map(p => (
                            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                                <span>{p.name} - <b>{p.price}€</b></span>
                                <div>
                                    <button onClick={() => startEditProduct(p)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>✏️</button>
                                    <button onClick={() => deleteProduct(p.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>🗑️</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div>
                        <h4>Mercatini ({markets.length})</h4>
                        {markets.map(m => (
                            <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                                <span>{m.name}</span>
                                <div>
                                    <button onClick={() => startEditMarket(m)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>✏️</button>
                                    <button onClick={() => deleteMarket(m.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>🗑️</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}