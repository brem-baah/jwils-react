import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppBtn from '../ui/WhatsAppBtn';
import BackToTop from '../ui/BackToTop';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--header-h)' }}>
        {children}
      </main>
      <Footer />
      <WhatsAppBtn />
      <BackToTop />
    </>
  );
}
