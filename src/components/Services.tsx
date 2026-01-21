import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Waves, Droplets, Wind, Zap, Disc, Shield, X, CheckCircle2, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const icons = [Waves, Droplets, Zap, Shield, Wind, Disc];

const Services = () => {
    const { t } = useLanguage();
    const [selectedService, setSelectedService] = useState<any>(null);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedService(null);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    // Map icons to translated services
    const services = t.services.items.map((service, index) => ({
        ...service,
        icon: icons[index] || Waves,
        price: index === 0 ? '$25' : index === 1 ? '$45' : index === 2 ? '$85' : index === 3 ? '$299' : index === 4 ? '$120' : '$60',
        popular: index === 1,
    }));

    return (
        <section id="services" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4"
                    >
                        {t.services.title} <span className="text-primary italic">{t.services.titleAccent}</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        {t.services.subtitle}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`p-8 rounded-3xl border ${service.popular
                                ? 'bg-primary/5 border-primary/50 ring-1 ring-primary/20 relative overflow-hidden liquid-shadow'
                                : 'bg-white/5 border-white/10'
                                } group transition-all duration-300 hover-lift`}
                        >
                            {service.popular && (
                                <div className="absolute top-4 right-4 bg-primary text-slate-950 text-xs font-black px-3 py-1 rounded-full shadow-[0_0_15px_rgba(0,210,255,0.5)]">
                                    {t.services.popular}
                                </div>
                            )}

                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform ${service.popular ? 'bg-primary text-slate-950 shadow-[0_0_20px_rgba(0,210,255,0.4)]' : 'bg-white/10 text-primary'
                                }`}>
                                <service.icon size={28} />
                            </div>

                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                                <span className="text-2xl font-black text-primary">{service.price}</span>
                            </div>

                            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                                {service.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-xs font-medium text-slate-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => setSelectedService(service)}
                                className={`w-full py-4 rounded-xl font-bold transition-all ${service.popular
                                    ? 'bg-primary text-slate-950 hover:bg-primary/90'
                                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                                    }`}
                            >
                                {t.services.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Purchase Modal */}
            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-lg glass-premium rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 md:p-12">
                                <button
                                    onClick={() => setSelectedService(null)}
                                    className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                                >
                                    <X size={20} />
                                </button>

                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-slate-950">
                                        <selectedService.icon size={32} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-white tracking-tighter">
                                            {selectedService.title}
                                        </h3>
                                        <p className="text-primary font-bold">{selectedService.price}</p>
                                    </div>
                                </div>

                                <div className="space-y-6 mb-10">
                                    <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20">
                                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                            <CheckCircle2 size={18} className="text-primary" />
                                            {t.services.purchaseModal.title}
                                        </h4>
                                        <p className="text-slate-400 text-sm mb-4">
                                            {t.services.purchaseModal.subtitle}
                                        </p>
                                        <ul className="space-y-3">
                                            {t.services.purchaseModal.steps.map((step, i) => (
                                                <li key={i} className="flex gap-3 text-xs text-slate-300 leading-relaxed">
                                                    <span className="text-primary font-black">0{i + 1}.</span>
                                                    {step}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setSelectedService(null)}
                                        className="flex-1 py-4 rounded-xl font-bold bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all text-sm"
                                    >
                                        {t.services.purchaseModal.close}
                                    </button>
                                    <a
                                        href="#booking"
                                        onClick={() => setSelectedService(null)}
                                        className="flex-[1.5] py-4 rounded-xl font-bold bg-primary text-slate-950 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 text-sm"
                                    >
                                        {t.services.purchaseModal.cta}
                                        <ChevronRight size={18} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Services;
