// src/Components/Home.js
import React from 'react';
import Navbar from './Navbar';
import Banner from './Banner'
import ProductGrid from './ProductGrid';
import Feedback from './Feedback';
import Contact from './Contact';
import VideoSection from './VideoSection';


const Home = () => {
   document.title = 'Snapdeal';
  return (
    <>
     <Banner/>
     <ProductGrid/>
     <Feedback/>
     <VideoSection/>
     
    </>
  );
};

export default Home;
