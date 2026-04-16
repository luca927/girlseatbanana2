import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const CategoryPage = ({ products, onAddToCart, onlyNew = false }) => {
  const { gender } = useParams();

  // Mapping preciso
  const categoryMapping = { 
    'men': 'uomo', 
    'women': 'donna' 
  };

  let finalProducts = [];

  if (onlyNew) {
    // Ordina per data e prendi i più recenti
    finalProducts = [...products]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 8);
  } else {
    const dbCategory = categoryMapping[gender?.toLowerCase()];
    // Filtro con pulizia stringhe (trim)
    finalProducts = products.filter(p => 
      p.category && p.category.toString().toLowerCase().trim() === dbCategory
    );
  }

  return (
    <div style={{ paddingTop: '40px' }}>
      <h1 style={{ textAlign: 'center', textTransform: 'uppercase', fontWeight: '900', fontSize: '3rem' }}>
        {onlyNew ? "New Arrivals" : `${gender} Collection`}
      </h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '30px', padding: '40px', maxWidth: '1400px', margin: '0 auto' 
      }}>
        {finalProducts.length > 0 ? (
          finalProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))
        ) : (
          <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: '100px' }}>
             <p>Nessun prodotto trovato per: {onlyNew ? 'New' : gender}</p>
             <small>Database cerca: {categoryMapping[gender] || 'null'}</small>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;