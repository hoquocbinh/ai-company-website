import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import Portfolio from './pages/Portfolio';
import AIProducts from './pages/AIProducts';
import Courses from './pages/Courses';
import Contact from './pages/Contact';
import Logos from './pages/Logos';
import Links from './pages/Links';
import ImageStyles from './pages/ImageStyles';
import Legal from './pages/Legal';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

const V2App = lazy(() => import('./v2/V2App'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function SiteLayout() {
  return (
    <div className="app">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/v2/*" element={<Suspense fallback={null}><V2App /></Suspense>} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/ai-products" element={<AIProducts />} />
          <Route path="/ai-projects" element={<Navigate to="/ai-products" replace />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal page="privacy" />} />
          <Route path="/terms" element={<Legal page="terms" />} />
          <Route path="/links" element={<Links />} />
          <Route path="/logos" element={<Logos />} />
          <Route path="/image-styles" element={<ImageStyles />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
