// BuyNow.jsx
import React from 'react';
import { useLocation, useParams,Link } from 'react-router-dom';
import './BuyNow.css';

const BuyNow = () => {
  document.title="Buy Now Snapdeal";
  const { id } = useParams();
  const location = useLocation();
  const product = location.state?.product;

  return (
    <div className="buy-now-container">
      <h2 className="buy-now-title">Buy Now</h2>
      {product ? (
        <div className="product-details">
          <img src={product.image ||product.thumbnail} alt={product.title} />
          <div className="product-info">
            <h3>{product.title}</h3>
            <p>Price: ₹{Math.round(product.price * 85)}</p>
            <button className="place-order-btn"><Link to='/Success' style={{color:'White', textDecoration:'none'}}>Place Order</Link></button>
          </div>
        </div>
      ) : (
        <p className="product-not-found">Product not found.</p>
      )}
    </div>
  );
};

export default BuyNow;

