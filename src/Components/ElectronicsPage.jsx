import React, { useEffect, useState } from 'react';
import './ElectronicsPage.css';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Electronics = () => {
  document.title = 'Electronics Snapdeal';

  const [electronics, setElectronics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wishlist, setWishlist] = useState(() => {
  const storedWishlist = localStorage.getItem('wishlist');
  return storedWishlist ? JSON.parse(storedWishlist) : [];
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchElectronics = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.in/api/products?limit=65');
        const data = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        setElectronics(data); //No image filtering
        setError(null);
      } catch (err) {
        console.error('Error fetching electronics:', err);
        setError('⚠️ Oops! Failed to load electronics. Please check your internet or try again later.');
        setElectronics([]);
      } finally {
        setLoading(false);
      }
    };

    fetchElectronics();
  }, []);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const handleAddToWishlist = (product) => {
    setWishlist((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        toast.info("Already in wishlist!", { autoClose: 5000 });
        return prev;
      }
      toast.success(`Added to wishlist: ${product.title}`, { autoClose: 5000 });
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (productId) => {
    setWishlist((prev) => {
      toast.warn('Removed from wishlist', { autoClose: 2000 });
      return prev.filter(item => item.id !== productId);
    });
  };

  const handleBuyNow = (product) => {
    toast.success(`Proceeding to buy: ${product.title}`, { autoClose: 1500 });
    setTimeout(() => {
      navigate(`/buy-now/${product.id}`, { state: { product } });
    }, 1500);
  };

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  //  Loader
  if (loading) {
    return (
      <div className="loader">
        <div></div>
      </div>
    );
  }

  //  Error
  if (error) {
    return (
      <div className="error-container">
        <h2>{error}</h2>
        <button className="retry-btn" onClick={() => window.location.reload()}>🔄 Retry</button>
      </div>
    );
  }

  return (
    <div className="electronics-container">
      {electronics.map((item) => (
        <div className="product-card" key={item.id}>
          <img
            src={item.image }
            />
          <h3>{item.title.length > 50 ? item.title.slice(0, 50) + '...' : item.title}</h3>
          <p>₹{Math.round(item.price * 85)}</p>
          <div className="button-group">
            <button className="buy-now-btn" onClick={() => handleBuyNow(item)}>Buy Now</button>
            {isInWishlist(item.id) ? (
              <button className="wishlist-btn" onClick={() => handleRemoveFromWishlist(item.id)}>
                Remove Wishlist
              </button>
            ) : (
              <button className="wishlist-btn" onClick={() => handleAddToWishlist(item)}>
                Wishlist
              </button>
            )}
          </div>
        </div>
      ))}
      <ToastContainer position="top-right" />
    </div>
  );
};

export default Electronics;






