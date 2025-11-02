// components/ProductCard.js
import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }
    
    return stars;
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        {product.discount > 0 && (
          <span className="discount-badge">-{product.discount}%</span>
        )}
        <button className="wishlist-btn">❤</button>
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-rating">
          {renderStars(product.rating)}
          <span className="rating-count">({Math.floor(Math.random() * 100) + 1})</span>
        </div>
        
        <div className="product-price">
          {product.discount > 0 ? (
            <>
              <span className="current-price">
                ${(product.price * (1 - product.discount / 100)).toFixed(2)}
              </span>
              <span className="original-price">${product.price.toFixed(2)}</span>
            </>
          ) : (
            <span className="current-price">${product.price.toFixed(2)}</span>
          )}
        </div>
        
        <div className="product-colors">
          {product.colors.map((color, index) => (
            <span 
              key={index} 
              className="color-dot" 
              style={{ backgroundColor: color.toLowerCase() }}
              title={color}
            ></span>
          ))}
        </div>
        
        <button className="add-to-cart-btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;