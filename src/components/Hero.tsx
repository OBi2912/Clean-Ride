import { motion } from 'framer-motion';
import { ChevronRight, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <div className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero-bg.png"
                    alt="Premium Car Detailing"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-bold tracking-wide mb-6 border border-primary/30">
                            <Sparkles size={16} />
                            {t.hero.badge}
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 leading-tight">
                            {t.hero.title} <br />
                            <span className="text-gradient italic">{t.hero.titleAccent}</span>
                        </h1>

                        <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
                            {t.hero.description}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <a
                                href="#booking"
                                className="bg-primary hover:bg-primary/90 text-slate-950 font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg liquid-shadow"
                            >
                                {t.hero.ctaBook}
                                <ChevronRight size={20} />
                            </a>
                            <a
                                href="#gallery"
                                className="glass-premium text-white font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all hover:bg-white/10 border border-white/10 hover-lift"
                            >
                                {t.hero.ctaGallery}
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            {[
                                { icon: ShieldCheck, title: t.hero.features.premium, desc: t.hero.features.premiumDesc },
                                { icon: Clock, title: t.hero.features.express, desc: t.hero.features.expressDesc },
                                { icon: Sparkles, title: t.hero.features.deep, desc: t.hero.features.deepDesc },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                                        <item.icon className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-sm leading-tight">{item.title}</h3>
                                        <p className="text-slate-500 text-xs">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute right-[-10%] bottom-[-10%] w-1/3 h-1/3 bg-primary/10 blur-[100px] -z-10 animate-blob"></div>
            <div className="absolute left-[20%] top-[10%] w-1/4 h-1/4 bg-accent/5 blur-[80px] -z-10 animate-blob animation-delay-2000"></div>
        </div>
    );
};

export default Hero;
