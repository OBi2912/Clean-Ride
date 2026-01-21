import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Car, Menu, X, Phone, Languages } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
    const { language, setLanguage, t } = useLanguage();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMobileMenuOpen(false);
        };
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('keydown', handleEsc);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleEsc);
        };
    }, []);

    const navLinks = [
        { name: t.nav.home, href: '#' },
        { name: t.nav.services, href: '#services' },
        { name: t.nav.gallery || 'Gallery', href: '#gallery' },
        { name: t.nav.pricing, href: '#pricing' },
        { name: t.nav.booking, href: '#booking' },
    ];

    const toggleLanguage = () => {
        setLanguage(language === 'es' ? 'en' : 'es');
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'py-4 glass-premium' : 'py-6 bg-transparent'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 group">
                    <div className="bg-primary p-2 rounded-xl group-hover:scale-110 transition-transform">
                        <Car className="text-slate-950 w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-white">
                        CLEAN<span className="text-primary italic">RIDE</span>
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                    <button
                        onClick={toggleLanguage}
                        className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider"
                    >
                        <Languages size={18} />
                        {language === 'es' ? 'EN' : 'ES'}
                    </button>

                    <a
                        href="tel:+123456789"
                        className="flex items-center gap-2 bg-primary text-slate-950 hover:bg-primary/90 px-6 py-2.5 rounded-full text-sm font-black transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:scale-105 active:scale-95"
                    >
                        <Phone size={16} />
                        {t.nav.bookNow}
                    </a>
                </div>

                {/* Mobile Controls */}
                <div className="flex items-center gap-4 md:hidden">
                    <button
                        onClick={toggleLanguage}
                        className="text-slate-300 hover:text-primary transition-colors text-xs font-bold uppercase tracking-wider p-2 bg-white/5 rounded-lg border border-white/10"
                    >
                        {language === 'es' ? 'EN' : 'ES'}
                    </button>
                    <button
                        className="text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 glass-premium py-8 px-6 md:hidden flex flex-col gap-6"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-lg font-semibold text-slate-300 hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="tel:+123456789"
                        className="flex items-center justify-center gap-2 bg-primary text-slate-950 px-4 py-4 rounded-xl text-lg font-bold transition-all"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <Phone size={20} />
                        {t.nav.bookNow}
                    </a>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
