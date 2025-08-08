// src/store/WishlistContext.js

import React, { createContext, useState, useEffect } from 'react';

// Create context
export const WishlistContext = createContext();

// Provider component
export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  // Load from localStorage on component mount
  useEffect(() => {
    const storedWishlist = localStorage.getItem('wishlist');
    if (storedWishlist) {
      setWishlist(JSON.parse(storedWishlist));
    }
  }, []);

  // Save to localStorage when wishlist changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add item if not already in wishlist
  const addToWishlist = (item) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((i) => i.id === item.id);
      if (exists) return prevWishlist;
      return [...prevWishlist, item];
    });
  };

  // Remove item by ID
  const removeFromWishlist = (id) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter((item) => item.id !== id)
    );
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

