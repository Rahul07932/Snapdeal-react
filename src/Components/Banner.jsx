// Banner.jsx
import React from 'react';
import Slider from 'react-slick';

// CSS and assets imports should still be at the top!
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Banner.css';

import Bannerone from '../assests/Banner1image.png';
import Bannertwo from '../assests/Banner2image.png';
import Bannerthree from '../assests/Banner3image.png'; 
import Bannerfour from '../assests/Banner4image.png';


const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const images = [
    {
      src: Bannerone,
      text: 'Big Sale is On!',
      subtext: 'Grab up to 50% off on your favorite electronics and fashion.',
    },
    {
      src: Bannertwo,
      text: 'Exclusive Fashion Deals',
      subtext: 'Trendy styles at unbeatable prices!',
    },
    {
      src: Bannerthree,
      text: 'Tech Mega Sale',
      subtext: 'Smartphones, laptops & more at 40% off.',
    },
    {
      src: Bannerfour,
      text: 'Home Appliances Offer',
      subtext: 'Make your home smarter with huge discounts!',
    },
  ];

  return (
    <div className="banner-slider">
      <Slider {...settings}>
        {images.map((item, index) => (
          <div key={index} className="banner-slide">
            <img src={item.src} alt={`Banner ${index + 1}`} />
            <div className="banner-text">
              <h2>{item.text}</h2>
              <p>{item.subtext}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;
