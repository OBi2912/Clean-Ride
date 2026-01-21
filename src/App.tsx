import { useState, useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Services from './components/Services.tsx';
import Pricing from './components/Pricing.tsx';
import BookingSystem from './components/BookingSystem.tsx';
import Footer from './components/Footer.tsx';
import Gallery from './components/Gallery.tsx';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-primary selection:text-white">
        <AnimatePresence>
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
            >
              <div className="relative">
                <div className="h-24 w-24 rounded-full border-t-2 border-b-2 border-primary animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold tracking-tighter text-primary">CR</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="fixed inset-0 -z-10 bg-slate-950 overflow-hidden bg-mesh">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full mix-blend-screen filter blur-[100px] opacity-[0.15] animate-blob"></div>
                <div className="absolute top-[10%] right-[-5%] w-[35%] h-[35%] bg-secondary rounded-full mix-blend-screen filter blur-[100px] opacity-[0.15] animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[20%] left-[15%] w-[30%] h-[30%] bg-accent rounded-full mix-blend-screen filter blur-[100px] opacity-[0.1] animate-blob animation-delay-4000"></div>
                <div className="absolute bottom-[-10%] right-[10%] w-[45%] h-[45%] bg-primary rounded-full mix-blend-screen filter blur-[120px] opacity-[0.1] animate-blob"></div>
              </div>

              <Navbar />
              <main>
                <Hero />
                <Services />
                <Gallery />
                <Pricing />
                <BookingSystem />
              </main>
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LanguageProvider>
  );
}

export default App;
