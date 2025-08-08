// src/pages/WishlistPage.js
import React, { useContext } from 'react';
import { WishlistContext } from './store/WishlistContext';
 import './WishlistPage.css';

const WishlistPage = () => {
  const { wishlist } = useContext(WishlistContext);

  return (
    <div className="wishlist-page">
      <h2>My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <div className="wishlist-item" key={item.id}>
              <img src={item.image ||item.thumbnail} alt={item.title} />
              <h4>{item.title}</h4>
              <p>₹{Math.round(item.price * 85)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
