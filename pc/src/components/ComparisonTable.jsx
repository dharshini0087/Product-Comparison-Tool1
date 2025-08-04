import React, { useState } from 'react';
import '../styles/ComparisonTable.css';

const ComparisonTable = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="comparison-container">
      {products.length > 0 ? (
        <div className="comparison-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="product-image"
                onError={(e) => (e.target.src = 'https://via.placeholder.com/150')}
              />
              <h3>{product.name}</h3>
              <p>Price: {product.price}</p>
              <ul>
                {product.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              <p>Quality Score: {product.qualityScore || 'N/A'}</p>
              <button className="details-button" onClick={() => handleViewDetails(product)}>
                View Details
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No products available to compare.</p>
      )}

      {selectedProduct && (
        <div className="product-details">
          <div className="details-overlay" onClick={() => setSelectedProduct(null)}></div>
          <div className="details-content">
            <h2>{selectedProduct.name}</h2>
            <p>Price: {selectedProduct.price}</p>
            <p>Quality Score: {selectedProduct.qualityScore}</p>
            <h3>Features:</h3>
            <ul>
              {selectedProduct.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            <h3>Security Details:</h3>
            <ul>
              <li>Encryption: {selectedProduct.security.encryption || 'N/A'}</li>
              <li>Privacy Settings: {selectedProduct.security.privacySettings || 'N/A'}</li>
              <li>Locks: {selectedProduct.security.locks || 'N/A'}</li>
            </ul>
            <h3>Performance Details:</h3>
            <ul>
              <li>Speed: {selectedProduct.performance.speed || 'N/A'} GHz</li>
              <li>Operating Time: {selectedProduct.performance.operatingTime || 'N/A'} Hours</li>
            </ul>
            <h3>Durability:</h3>
            <ul>
              <li>Lifespan: {selectedProduct.durability.lifespan || 'N/A'} Years</li>
              <li>Warranty: {selectedProduct.durability.warranty || 'N/A'} Years</li>
            </ul>
            <button className="close-button" onClick={() => setSelectedProduct(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComparisonTable;
