import React from 'react';
import './ProductGrid.css'; 
import PhoneImage from '../assests/Oneplus-11g-5g.png';
import Headphones from '../assests/boat-Headphones.jpg';
import Shoes from '../assests/Shoes.jpg'
const products = [
  { title: 'Oneplus 11  5G', price: 35899, rating: 4, imgAlt: 'Smartphone', imgSrc:PhoneImage },
  { title: 'Boat Headphones', price: 5999, rating: 4, imgAlt: 'Headphones', imgSrc: Headphones },
  { title: ' Puma Running Shoes', price: 4999, rating: 5, imgAlt: 'Running Shoes', imgSrc: Shoes },
 
];

const ProductGrid = () => (
  <section className="products">
    <h2 className="featured-heading">Featured Products</h2>
    <br></br>
    <div className="product-grid">
      {products.map((p, i) => (
        <div key={i} className="product-card">
          <img src={p.imgSrc} alt={p.imgAlt} height="200" />
          <h3>{p.title}</h3>
          <div className="rating">{'★'.repeat(p.rating)}{'☆'.repeat(5 - p.rating)}</div>
          <div className="price">Price {p.price}</div>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  </section>
);

export default ProductGrid;
