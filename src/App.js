// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar.jsx';
import Home from './Components/Home';
import RegistrationForm from './Components/RegistrationForm';
import './App.css';
import Footer from './Components/Footer';
import LoginForm from './Components/LoginForm';
import ElectronicsPage from './Components/ElectronicsPage';
import FashionPage from './Components/FashionPage';
import WishlistPage from './Components/WishlistPage';
import BuyNow from './Components/BuyNow';
import CustomerCare from './Components/CustomerCare';
import FAQ from './Components/FAQ';
import Contact from './Components/Contact'; 
import ReturnPolicy from './Components/ReturnPolicy';
import TermsAndConditions from './Components/TermsAndConditions';
import Security from './Components/Security';
import Privacy from './Components/privacy';
import AboutUs from './Components/AboutUs';
import Careers from './Components/Careers';
import Press from './Components/Press';
import Blog from './Components/Blog';
import OrderSuccess from './Components/OrderSucess.jsx';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/electronics" element={<ElectronicsPage />} />
        <Route path="/fashion" element={<FashionPage />} />
        <Route path="/login" element={<LoginForm/>}/>
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/buy-now/:id" element={<BuyNow />} /> 
        <Route path='/CustomerCare' element={<CustomerCare/>}/>
        <Route path="/faq" element={<FAQ />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Return" element={<ReturnPolicy/>}/>
        <Route path="/Terms" element={<TermsAndConditions/>}/>
        <Route path="/Secure" element={<Security/>}/>
        <Route path="/Privacy" element={<Privacy/>}/>
        <Route path="/About" element={<AboutUs/>}/>
        <Route path='/Careers' element={<Careers/>}/>
        <Route path='/Press' element={<Press/>}/>
        <Route path="/Blog" element={<Blog/>}/>
        <Route path="/Success" element={<OrderSuccess/>}/>
        {/* Add more routes if needed */}
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;


