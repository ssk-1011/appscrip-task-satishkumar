// Home.js - Home page component
import React, { useState, useEffect } from 'react';
import Filters from './Filters';
import ProductGrid from './ProductGrid';
import './Home.css';

function Home({ setSearchQuery }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 1000],
    colors: [],
    sizes: [],
    brands: []
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, localSetSearchQuery] = useState('');

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        
        // Enhance the data with additional properties needed for our design
        const enhancedData = data.map(product => ({
          ...product,
          colors: ['Red', 'Blue', 'Black', 'White'].slice(0, Math.floor(Math.random() * 3) + 1),
          sizes: ['S', 'M', 'L', 'XL'].slice(0, Math.floor(Math.random() * 3) + 1),
          brand: ['Nike', 'Adidas', 'Puma', 'Zara'][Math.floor(Math.random() * 4)],
          rating: Math.floor(Math.random() * 3) + 3,
          discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0
        }));
        
        setProducts(enhancedData);
        setFilteredProducts(enhancedData);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Apply filters when they change
  useEffect(() => {
    let result = [...products];
    
    if (filters.categories.length > 0) {
      result = result.filter(product => 
        filters.categories.includes(product.category)
      );
    }
    
    result = result.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );
    
    if (filters.colors.length > 0) {
      result = result.filter(product => 
        product.colors.some(color => filters.colors.includes(color))
      );
    }
    
    if (filters.sizes.length > 0) {
      result = result.filter(product => 
        product.sizes.some(size => filters.sizes.includes(size))
      );
    }

    if (filters.brands.length > 0) {
      result = result.filter(product => 
        filters.brands.includes(product.brand)
      );
    }

    if (searchQuery.trim() !== '') {
      result = result.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [filters, products, searchQuery]);

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearchChange = (query) => {
    localSetSearchQuery(query);
    setSearchQuery(query); // Update search in Header through props
  };

  return (
    <div className="home">
      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            <Filters 
              filters={filters} 
              updateFilters={updateFilters}
              products={products}
            />
            <ProductGrid 
              products={filteredProducts} 
              loading={loading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
