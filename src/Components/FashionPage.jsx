import React, { useEffect, useState } from 'react';
import './FashionPage.css';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const FashionPage = () => {
  document.title = 'Fashion Snapdeal';

  const [fashionItems, setFashionItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wishlist, setWishlist] = useState(() => {
    const storedWishlist = localStorage.getItem('wishlist');
    return storedWishlist ? JSON.parse(storedWishlist) : [];
  });

  const navigate = useNavigate();

  const fetchFashion = async () => {
    try {
      setLoading(true);
      setError(null); // reset error before retry
      const menFashionRes = await axios.get("https://dummyjson.com/products/category/mens-shirts");
      const womenFashionRes = await axios.get("https://dummyjson.com/products/category/womens-dresses");

      const menFashion = Array.isArray(menFashionRes.data.products) ? menFashionRes.data.products : [];
      const womenFashion = Array.isArray(womenFashionRes.data.products) ? womenFashionRes.data.products : [];

      const combinedFashion = [...menFashion, ...womenFashion]
        .filter(item => item.thumbnail && item.thumbnail.trim() !== '')
        

      setFashionItems(combinedFashion);
    } catch (err) {
      console.error('Error fetching fashion items:', err);
      setError('⚠️ Oops! Failed to load fashion items. Please check your connection or try again.');
      setFashionItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFashion();
  }, []);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const isInWishlist = (product) => {
    return wishlist.some(item => item.id === product.id);
  };

  const toggleWishlist = (product) => {
    if (isInWishlist(product)) {
      setWishlist(prev => prev.filter(item => item.id !== product.id));
      toast.warn(`Removed from wishlist: ${product.title}`, { autoClose: 5000 });
    } else {
      setWishlist(prev => [...prev, product]);
      toast.success(`Added to wishlist: ${product.title}`, { autoClose: 5000 });
    }
  };

  const handleBuyNow = (product) => {
    toast.success(`Proceeding to buy: ${product.title}`, { autoClose: 5000 });
    setTimeout(() => {
      navigate(`/buy-now/${product.id}`, { state: { product } });
    }, 1500);
  };

  // Loader UI
  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader1"></div>
      </div>
    );
  }

  // Error UI
  if (error) {
    return (
      <div className="error-container">
        <h2>{error}</h2>
        <button className="retry-btn" onClick={fetchFashion}>🔁 Retry</button>
      </div>
    );
  }

  return (
    <div className="electronics-container">
      {fashionItems.map((item) => (
        <div className="product-card" key={item.id}>
          <img
            src={item.thumbnail}
            alt={item.title}
            onError={() => {
              setFashionItems((prev) => prev.filter((product) => product.id !== item.id));
            }}
          />
          <h3>{item.title.length > 50 ? item.title.slice(0, 50) + '...' : item.title}</h3>
          <p>₹{Math.round(item.price * 85)}</p>
          <div className="button-group">
            <button className="buy-now-btn" onClick={() => handleBuyNow(item)}>Buy Now</button>
            <button className="wishlist-btn" onClick={() => toggleWishlist(item)}>
              {isInWishlist(item) ? 'Remove Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      ))}
      <ToastContainer position="top-right" />
    </div>
  );
};

export default FashionPage;



