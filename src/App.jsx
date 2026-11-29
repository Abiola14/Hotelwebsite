import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import Home from '../pages/Home';
import Contact from '../pages/Contact';
import AboutUs from '../pages/AboutUs'
import FacilitiesPage from '../pages/FacilitiesPage';
import Rooms from '../pages/Rooms';
import WhatsAppButton from '../components/WhatsAppButton';
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutUs/>}/>
          <Route path="/facilities" element={<FacilitiesPage/>}/>
             <Route path="/rooms" element={<Rooms/>}/>
      </Routes>

      <Footer />
<WhatsAppButton/>
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;