import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import di tutti i componenti
import Navbar from './components/navbar';
import ProductCarousel from './components/productCarousel';
import ProductCard from './components/productCard';
import MarketDetail from './pages/MarketDetail';
import MarketCarousel from './components/MarketCarousel';
import Admin from './pages/Admin'; 
import ProductDetail from './pages/productDetails';
import CategoryPage from './pages/CategoryPage'; 
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import LookSection from './components/LookSection';
import CategoryGrid from './components/CategoryGrid';
import ScrollToTop from './components/ScrollToTop';
import Login from './pages/login';

export default function App() {
    const [products, setProducts] = useState([]);
    const [markets, setMarkets] = useState([]);
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('shopping-cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Fetch dati dal backend
    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Errore caricamento prodotti:", err));
            
        fetch('http://127.0.0.1:8000/api/markets')
            .then(res => res.json())
            .then(data => setMarkets(data))
            .catch(err => console.error("Errore caricamento mercatini:", err));
    }, []);

    // Salvataggio carrello
    useEffect(() => {
        localStorage.setItem('shopping-cart', JSON.stringify(cart));
    }, [cart]);

    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product) => {
        setCart(prev => [...prev, product]);
        setIsCartOpen(true);
    };

    const removeFromCart = (indexToRemove) => {
        setCart(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    const looksData = [
        { id: 1, image: '/look1.jpg', title: 'Urban Ninja' },
        { id: 2, image: '/look2.jpg', title: 'Summer Goth' },
        { id: 3, image: '/look3.jpg', title: 'Vintage Vibes' },
        { id: 4, image: '/look4.jpg', title: 'Monochrome Magic' },
        { id: 5, image: '/look5.jpg', title: 'Boho Chic' },
        { id: 6, image: '/look6.jpg', title: 'Street Style' },
    ];

    return (
        <div style={{ width: '100%', backgroundColor: 'var(--purple)', minHeight: '100vh' }}>
            <ScrollToTop />
            
           <div className="marquee-container">
                <div className="marquee-content">
                    FREE SHIPPING ON ORDERS OVER 100€ — SHOP THE NEW COLLECTION — (NOT ONLY) GIRL EAT BANANA — RE:GENERATION MINDS — &nbsp;
                    FREE SHIPPING ON ORDERS OVER 100€ — SHOP THE NEW COLLECTION — (NOT ONLY) GIRL EAT BANANA — RE:GENERATION MINDS — &nbsp;
                </div>
            </div>
            <Navbar cartCount={cart.length} onCartClick={() => setIsCartOpen(true)} />
            
            {/* Drawer del carrello sempre pronto */}
            <CartDrawer 
                isOpen={isCartOpen} 
                onClose={() => setIsCartOpen(false)} 
                cart={cart} 
                onRemove={removeFromCart} 
            />

            <Routes>
                {/* TUTTE LE ROTTE RIPRISTINATE */}
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/new" element={<CategoryPage products={products} onAddToCart={addToCart} onlyNew={true} />} />
                <Route path="/category/:gender" element={<CategoryPage products={products} onAddToCart={addToCart} />} />
                <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
                <Route path="/markets/:id" element={<MarketDetail />} />
                <Route path="/admin" element={localStorage.getItem('isAdmin') === 'true' ? <Admin /> : <Navigate to="/login" />} />

                <Route 
                    path="/admin" 
                    element={
                    localStorage.getItem('isAdmin') === 'true' 
                        ? <Admin /> 
                        : <Navigate to="/login" />
                    } 
                />
                
                {/* HOME PAGE */}
                <Route path="/" element={
                    <div>
                        {/* Sezione New Collection */}
                        <section className="b-section">
                            <h2 style={{  marginLeft: '5%', 
                                backgroundColor: '#fff', 
                                color: '#000', 
                                padding: '10px 20px',
                                display: 'inline-block',
                                textTransform: 'uppercase',
                                fontWeight: '900',
                                transform: 'rotate(-1deg)',
                                marginBottom: '40px' }}>
                                New Collection
                            </h2>
                            <div className="horizontal-scroll">
                                {products.map(product => (
                                    <div key={product.id} className="scroll-item">
                                        <ProductCard product={product} onAddToCart={addToCart} />
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Sezione Categorie */}
                        <section className="b-section">
                            <CategoryGrid /> 
                        </section>

                        {/* Sezione Looks */}
                        <section className="b-section">
                            <LookSection looksData={looksData} />
                        </section>

                        {/* Sezione Consigliati */}
                        <section className="b-section">
                             <ProductCarousel products={products} title="You Might Also Like" onAddToCart={addToCart} />
                        </section>

                        {/* Sezione Mercatini (Gialla e senza bordo finale) */}
                        <section className="b-section is-yellow" style={{ borderBottom: 'none' }}>
                            <MarketCarousel markets={markets} title="Scopri i Nostri Mercatini" />
                        </section>
                    </div>
                } />
            </Routes>
            
            <Footer />
      </div>
  );
}