import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import Home       from './pages/Home';
import About      from './pages/About';
import Services   from './pages/Services';
import Portfolio  from './pages/Portfolio';
import Membership from './pages/Membership';
import Contact    from './pages/Contact';
import Book       from './pages/Book';

function NotFound() {
  return (
    <div style={{ textAlign:'center', padding:'8rem 2rem' }}>
      <h1 style={{ fontFamily:'var(--font-heading)', fontSize:'6rem', color:'var(--border-dark)' }}>404</h1>
      <h2 style={{ fontFamily:'var(--font-heading)', marginBottom:'1rem' }}>Page Not Found</h2>
      <p style={{ color:'var(--text-muted)', marginBottom:'2rem' }}>The page you're looking for doesn't exist.</p>
      <a href="/" className="btn btn-primary">Back to Home</a>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { fontFamily:'var(--font-body)', fontSize:'0.88rem', borderRadius:'8px' },
            success: { iconTheme: { primary:'var(--burgundy)', secondary:'white' } },
          }}
        />
        <Layout>
          <Routes>
            <Route path="/"           element={<Home />} />
            <Route path="/about"      element={<About />} />
            <Route path="/services"   element={<Services />} />
            <Route path="/portfolio"  element={<Portfolio />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/contact"    element={<Contact />} />
            <Route path="/book"       element={<Book />} />
            <Route path="*"           element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HelmetProvider>
  );
}
