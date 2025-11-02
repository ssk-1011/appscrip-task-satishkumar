// // App.js - Main component
// import React, { useState, useEffect } from 'react';
// import './App.css';
// import Header from './components/Header';
// import Filters from './components/Filters';
// import ProductGrid from './components/ProductGrid';
// import Footer from './components/Footer';

// function App() {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [filters, setFilters] = useState({
//     categories: [],
//     priceRange: [0, 1000],
//     colors: [],
//     sizes: [],
//     brands: []
//   });
//   const [loading, setLoading] = useState(true);

//   // Fetch products from API
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch('https://fakestoreapi.com/products');
//         const data = await response.json();
        
//         // Enhance the data with additional properties needed for our design
//         const enhancedData = data.map(product => ({
//           ...product,
//           // Add properties that might not be in the API but are in our design
//           colors: ['Red', 'Blue', 'Black', 'White'].slice(0, Math.floor(Math.random() * 3) + 1),
//           sizes: ['S', 'M', 'L', 'XL'].slice(0, Math.floor(Math.random() * 3) + 1),
//           brand: ['Nike', 'Adidas', 'Puma', 'Zara'][Math.floor(Math.random() * 4)],
//           rating: Math.floor(Math.random() * 3) + 3, // Random rating between 3-5
//           discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0 // 30% chance of discount
//         }));
        
//         setProducts(enhancedData);
//         setFilteredProducts(enhancedData);
//       } catch (error) {
//         console.error('Error fetching products:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // Apply filters when they change
//   useEffect(() => {
//     let result = [...products];
    
//     // Apply category filter
//     if (filters.categories.length > 0) {
//       result = result.filter(product => 
//         filters.categories.includes(product.category)
//       );
//     }
    
//     // Apply price range filter
//     result = result.filter(product => 
//       product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
//     );
    
//     // Apply color filter
//     if (filters.colors.length > 0) {
//       result = result.filter(product => 
//         product.colors.some(color => filters.colors.includes(color))
//       );
//     }
    
//     // Apply size filter
//     if (filters.sizes.length > 0) {
//       result = result.filter(product => 
//         product.sizes.some(size => filters.sizes.includes(size))
//       );
//     }
    
//     // Apply brand filter
//     if (filters.brands.length > 0) {
//       result = result.filter(product => 
//         filters.brands.includes(product.brand)
//       );
//     }
    
//     setFilteredProducts(result);
//   }, [filters, products]);

//   const updateFilters = (newFilters) => {
//     setFilters(newFilters);
//   };

//   return (
//     <div className="App">
//       <Header />
//       <main className="main-content">
//         <div className="container">
          
//           <div className="content-wrapper">
//             <Filters 
//               filters={filters} 
//               updateFilters={updateFilters}
//               products={products}
//             />
//             <ProductGrid 
//               products={filteredProducts} 
//               loading={loading}
//             />
//           </div>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// }

// export default App; 

// App.js - Main component
import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

function App() {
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
  const [searchQuery, setSearchQuery] = useState('');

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
          rating: Math.floor(Math.random() * 3) + 3, // Random rating between 3-5
          discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0 // 30% chance of discount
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
    
    // Apply category filter
    if (filters.categories.length > 0) {
      result = result.filter(product => 
        filters.categories.includes(product.category)
      );
    }
    
    // Apply price range filter
    result = result.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );
    
    // Apply color filter
    if (filters.colors.length > 0) {
      result = result.filter(product => 
        product.colors.some(color => filters.colors.includes(color))
      );
    }
    
    // Apply size filter
    if (filters.sizes.length > 0) {
      result = result.filter(product => 
        product.sizes.some(size => filters.sizes.includes(size))
      );
    }
    
    // Apply brand filter
    if (filters.brands.length > 0) {
      result = result.filter(product => 
        filters.brands.includes(product.brand)
      );
    }

    // Apply search filter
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

  return (
    <div className="App">
      <Header setSearchQuery={setSearchQuery} />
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
      <Footer />
    </div>
  );
}

export default App;
