import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Stili riutilizzabili
const inputStyle = { padding: '10px', border: '2px solid #000', fontSize: '16px', width: '100%', marginBottom: '10px', boxSizing: 'border-box' };
const submitBtnStyle = { padding: '12px', backgroundColor: '#28a745', color: '#fff', border: 'none', fontWeight: 'bold', cursor: 'pointer', textTransform: 'uppercase', width: '100%' };
const labelStyle = { fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', display: 'block', marginBottom: '5px' };

export default function Admin() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [markets, setMarkets] = useState([]);
    const [adminMode, setAdminMode] = useState('product'); // 'product' o 'market'
    const [editingId, setEditingId] = useState(null);

    // Stato per il Form Prodotti
    const [formData, setFormData] = useState({
        name: '', price: '', category: 'Donna', description: '', image_url: '', sizes: '', stock: 1
    });

    // Stato per il Form Mercatini
    const [marketData, setMarketData] = useState({
        name: '', location: '', date: '', cover_image: '', description: ''
    });

    // Funzione per caricare i dati dal Backend
    const fetchData = () => {
        fetch('http://127.0.0.1:8000/api/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Errore prodotti:", err));

        fetch('http://127.0.0.1:8000/api/markets')
            .then(res => res.json())
            .then(data => setMarkets(data))
            .catch(err => console.error("Errore mercatini:", err));
    };

    useEffect(() => {
        fetchData();
    }, []);

    // --- LOGICA PRODOTTI ---
    const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Invece di un oggetto semplice, usiamo FormData
    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('description', formData.description);
    data.append('sizes', formData.sizes);
    data.append('stock', formData.stock);

    // 2. Aggiungiamo il file solo se è stato selezionato
    if (formData.image_file) {
        data.append('image', formData.image_file);
    }

    const url = editingId 
        ? `http://127.0.0.1:8000/api/products/${editingId}` 
        : 'http://127.0.0.1:8000/api/products';
    
    // ATTENZIONE: Per modificare (PUT) con i file, Laravel a volte fa i capricci.
    // Il trucco professionale è usare POST e aggiungere un campo "_method"
    const method = 'POST'; 
    if (editingId) {
        data.append('_method', 'PUT');
    }

    const response = await fetch(url, {
        method: method,
        // IMPORTANTE: Rimuovi 'Content-Type': 'application/json'! 
        // Il browser lo imposterà da solo su 'multipart/form-data'
        body: data 
    });

    if (response.ok) {
        alert(editingId ? "Prodotto modificato!" : "Prodotto aggiunto!");
        setEditingId(null);
        // Reset del form incluso il campo file
        setFormData({ name: '', price: '', category: 'Donna', description: '', image_url: '', sizes: '', stock: 1, image_file: null });
        fetchData();
    } else {
        alert("Errore durante il salvataggio");
    }
};

    const deleteProduct = async (id) => {
        if (window.confirm("Eliminare questo prodotto definitivamente?")) {
            await fetch(`http://127.0.0.1:8000/api/products/${id}`, { method: 'DELETE' });
            fetchData();
        }
    };

    const startEditProduct = (p) => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setEditingId(p.id);
        setAdminMode('product');
        setFormData({
            name: p.name,
            price: p.price,
            category: p.category || 'Donna',
            description: p.description || '',
            image_url: p.image_url || '',
            sizes: p.sizes || '',
            stock: p.stock ?? 1
        });
    };

    // --- LOGICA MERCATINI ---
    const handleMarketSubmit = async (e) => {
        e.preventDefault();
        const url = editingId 
            ? `http://127.0.0.1:8000/api/markets/${editingId}` 
            : 'http://127.0.0.1:8000/api/markets';
        
        const method = editingId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(marketData)
        });

        if (response.ok) {
            alert(editingId ? "Mercatino salvato!" : "Mercatino creato!");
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setEditingId(m.id);
        setAdminMode('market');
        setMarketData({ 
            name: m.name, 
            location: m.location, 
            date: m.date, 
            cover_image: m.cover_image, 
            description: m.description 
        });
    };

    const handleLogout = () => {
        localStorage.removeItem('isAdmin'); // Cancella il "permesso"
        navigate('/login'); // Torna al login
    };

    return (
        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            
            {/* --- NUOVA SEZIONE: HEADER ADMIN CON LOGOUT --- */}
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                borderBottom: '3px solid #000', 
                paddingBottom: '10px', 
                marginBottom: '30px' 
            }}>
                <h1 style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '-1px' }}>
                    Dashboard Admin
                </h1>
                
                <button 
                    onClick={handleLogout}
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: '#000', 
                        color: '#fff', 
                        border: 'none', 
                        fontWeight: 'bold', 
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                    }}
                >
                    LOGOUT 🔒
                </button>
            </div>

            <div style={{ display: 'flex', gap: '50px' }}>
                
                {/* COLONNA SINISTRA: FORM */}
                <div style={{ flex: 1, backgroundColor: '#f4f4f4', padding: '20px', border: '2px solid #000', height: 'fit-content' }}>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <button 
                            onClick={() => { setAdminMode('product'); setEditingId(null); }} 
                            style={{ flex: 1, padding: '10px', backgroundColor: adminMode === 'product' ? '#000' : '#fff', color: adminMode === 'product' ? '#fff' : '#000', cursor: 'pointer', border: '1px solid #000' }}
                        >
                            PRODOTTI
                        </button>
                        <button 
                            onClick={() => { setAdminMode('market'); setEditingId(null); }} 
                            style={{ flex: 1, padding: '10px', backgroundColor: adminMode === 'market' ? '#000' : '#fff', color: adminMode === 'market' ? '#fff' : '#000', cursor: 'pointer', border: '1px solid #000' }}
                        >
                            MERCATINI
                        </button>
                    </div>

                    <h2 style={{ fontSize: '1.1rem', marginBottom: '15px' }}>
                        {editingId ? `MODIFICA ${adminMode.toUpperCase()}` : `AGGIUNGI ${adminMode.toUpperCase()}`}
                    </h2>

                    {adminMode === 'product' ? (
                        <form onSubmit={handleSubmit}>
                            <label style={labelStyle}>Nome Prodotto</label>
                            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required style={inputStyle} />
                            
                            <label style={labelStyle}>Prezzo (€)</label>
                            <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required style={inputStyle} />
                            
                            <label style={labelStyle}>Stock Disponibile</label>
                            <input type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required style={inputStyle} />
                            
                            <label style={labelStyle}>Categoria</label>
                            <select 
                                value={formData.category} 
                                onChange={e => setFormData({...formData, category: e.target.value})} 
                                style={{...inputStyle, backgroundColor: '#fff'}}
                            >
                                <option value="Donna">Donna</option>
                                <option value="Uomo">Uomo</option>
                                <option value="Accessori">Accessori</option>
                                <option value="Scarpe">Scarpe</option>
                            </select>

                            <label style={labelStyle}>Taglie (es: S,M,L o 38,39,40)</label>
                            <input type="text" value={formData.sizes} onChange={e => setFormData({...formData, sizes: e.target.value})} placeholder="S,M,L..." style={inputStyle} />
                            
                            <label style={labelStyle}>Foto Prodotto (Carica dal PC)</label>
                            <input 
                                type="file" 
                                onChange={e => setFormData({...formData, image_file: e.target.files[0]})} 
                                style={inputStyle} 
                                accept="image/*"
                            />
                            
                            <label style={labelStyle}>Descrizione</label>
                            <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{...inputStyle, height: '80px'}} />
                            
                            <button type="submit" style={submitBtnStyle}>{editingId ? "Salva Modifiche" : "Pubblica Prodotto"}</button>
                        </form>
                    ) : (
                        <form onSubmit={handleMarketSubmit}>
                            <label style={labelStyle}>Nome Mercatino</label>
                            <input type="text" value={marketData.name} onChange={e => setMarketData({...marketData, name: e.target.value})} required style={inputStyle} />
                            
                            <label style={labelStyle}>Data</label>
                            <input type="text" value={marketData.date} onChange={e => setMarketData({...marketData, date: e.target.value})} placeholder="Es: 25 Maggio" required style={inputStyle} />
                            
                            <label style={labelStyle}>Luogo</label>
                            <input type="text" value={marketData.location} onChange={e => setMarketData({...marketData, location: e.target.value})} required style={inputStyle} />
                            
                            <label style={labelStyle}>Immagine Copertina (URL)</label>
                            <input type="text" value={marketData.cover_image} onChange={e => setMarketData({...marketData, cover_image: e.target.value})} style={inputStyle} />
                            
                            <label style={labelStyle}>Descrizione</label>
                            <textarea value={marketData.description} onChange={e => setMarketData({...marketData, description: e.target.value})} style={{...inputStyle, height: '80px'}} />
                            
                            <button type="submit" style={{...submitBtnStyle, backgroundColor: '#007bff'}}> {editingId ? "Salva Modifiche" : "Crea Mercatino"} </button>
                        </form>
                    )}
                    
                    {editingId && (
                        <button 
                            onClick={() => { setEditingId(null); setFormData({name:'', price:'', category:'Donna', description:'', image_url:'', sizes:'', stock:1}); setMarketData({name:'', location:'', date:'', cover_image:'', description:''}); }} 
                            style={{ ...submitBtnStyle, backgroundColor: '#666', marginTop: '10px' }}
                        >
                            ANNULLA MODIFICA
                        </button>
                    )}
                </div>

                {/* COLONNA DESTRA: LISTE */}
                <div style={{ flex: 1, overflowY: 'auto', maxHeight: '85vh', paddingRight: '10px' }}>
                    <h3 style={{ borderBottom: '2px solid #000', paddingBottom: '10px' }}>Gestione Contenuti</h3>
                    
                    {/* Lista Prodotti */}
                    <div style={{ marginBottom: '40px' }}>
                        <h4 style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase' }}>Prodotti ({products.length})</h4>
                        {products.map(p => (
                            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center', opacity: p.stock == 0 ? 0.5 : 1 }}>
                                <span style={{ fontSize: '0.9rem' }}>
                                    {p.name} - <b>{p.price}€</b>
                                    {p.stock <= 0 && <span style={{ color: 'red', fontWeight: 'bold' }}> [SOLD OUT]</span>}
                                </span>
                                <div>
                                    <button onClick={() => startEditProduct(p)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>✏️</button>
                                    <button onClick={() => deleteProduct(p.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>🗑️</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Lista Mercatini */}
                    <div>
                        <h4 style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase' }}>Mercatini ({markets.length})</h4>
                        {markets.map(m => (
                            <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.9rem' }}>
                                    <b>{m.name}</b> <br />
                                    <small>{m.date} - {m.location}</small>
                                </span>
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