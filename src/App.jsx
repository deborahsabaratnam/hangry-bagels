import { useLayoutEffect } from 'react';

import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import OurStory from './pages/OurStory';
import Menu from './pages/Menu';
import PreOrder from './pages/PreOrder';


/* ========================================
   RESET SCROLL ON PAGE CHANGE
======================================== */

function ScrollToTop() {

  const { pathname } = useLocation();

  useLayoutEffect(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

  }, [pathname]);

  return null;
}


/* ========================================
   MAIN APPLICATION
======================================== */

function App() {

  return (

    <HashRouter>

      <SmoothScroll />

      <ScrollToTop />

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/menu"
          element={<Menu />}
        />

        <Route
          path="/our-story"
          element={<OurStory />}
        />

        <Route
          path="/pre-order"
          element={<PreOrder />}
        />

      </Routes>

      <Footer />

    </HashRouter>

  );
}

export default App;