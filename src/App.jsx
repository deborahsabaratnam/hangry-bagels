import { useLayoutEffect } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OurStory from './pages/OurStory';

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

function App() {
  return (
    <HashRouter>
      <SmoothScroll />
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/our-story"
          element={<OurStory />}
        />
      </Routes>
    </HashRouter>
  );
}

export default App;