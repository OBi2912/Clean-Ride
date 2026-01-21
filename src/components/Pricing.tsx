import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star, X, CheckCircle2, MessageCircle, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Pricing = () => {
    const { t } = useLanguage();
    const [selectedPlan, setSelectedPlan] = useState<any>(null);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedPlan(null);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    const plans = t.pricing.plans.map((plan, index) => ({
        ...plan,
        price: index === 0 ? '$99' : index === 1 ? '$189' : '$349',
        period: `/${t.pricing.month}`,
        premium: index === 1,
    }));

    return (
        <section id="pricing" className="py-24 bg-slate-900/50 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 bg-accent/20 text-accent rounded-full text-xs font-bold tracking-widest uppercase mb-4 border border-accent/30"
                    >
                        {t.pricing.badge}
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4">
                        {t.pricing.title} <span className="text-primary">{t.pricing.titleAccent}</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto">
                        {t.pricing.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index === 0 ? -20 : index === 2 ? 20 : 0 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-10 rounded-[3rem] ${plan.premium
                                ? 'bg-slate-800 border-2 border-primary relative transform lg:scale-105 z-10 liquid-shadow'
                                : 'bg-slate-900 border border-white/5'
                                } flex flex-col transition-all duration-300 hover-lift`}
                        >
                            {plan.premium && (
                                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-slate-950 px-6 py-2 rounded-full font-black text-sm shadow-[0_0_20px_rgba(0,210,255,0.6)] flex items-center gap-2">
                                    <Star size={16} fill="currentColor" /> {t.pricing.recommended}
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-5xl font-black text-white">{plan.price}</span>
                                    <span className="text-slate-500 font-medium">{plan.period}</span>
                                </div>
                                <p className="text-slate-400 mt-4 text-sm">{plan.desc}</p>
                            </div>

                            <div className="space-y-4 mb-10 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className={`p-1 rounded-full ${plan.premium ? 'bg-primary/20 text-primary' : 'bg-slate-800 text-slate-400'}`}>
                                            <Check size={14} />
                                        </div>
                                        <span className="text-sm font-medium text-slate-300">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setSelectedPlan(plan)}
                                className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center ${plan.premium
                                    ? 'bg-primary text-slate-950 hover:shadow-[0_0_30px_rgba(0,210,255,0.4)]'
                                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                                    }`}
                            >
                                {t.pricing.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Purchase Modal */}
            <AnimatePresence>
                {selectedPlan && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedPlan(null)}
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
                                    onClick={() => setSelectedPlan(null)}
                                    className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                                >
                                    <X size={20} />
                                </button>

                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center text-white">
                                        <Star size={32} fill="currentColor" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-white tracking-tighter uppercase leading-tight">
                                            {selectedPlan.name} <br />
                                            <span className="text-primary">{t.pricing.purchaseModal.title.split(' ')[1]}</span>
                                        </h3>
                                        <p className="text-slate-400 font-bold">{selectedPlan.price}{selectedPlan.period}</p>
                                    </div>
                                </div>

                                <div className="space-y-6 mb-10">
                                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                            <CheckCircle2 size={18} className="text-primary" />
                                            {t.pricing.purchaseModal.title}
                                        </h4>
                                        <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                                            {t.pricing.purchaseModal.subtitle}
                                        </p>
                                        <ul className="space-y-3">
                                            {t.pricing.purchaseModal.steps.map((step, i) => (
                                                <li key={i} className="flex gap-3 text-xs text-slate-300 leading-relaxed">
                                                    <span className="text-primary font-black">{t.pricing.purchaseModal.stepPrefix} 0{i + 1}</span>
                                                    {step}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button
                                        onClick={() => setSelectedPlan(null)}
                                        className="flex-1 py-4 rounded-xl font-bold bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all text-sm"
                                    >
                                        {t.pricing.purchaseModal.close}
                                    </button>
                                    <a
                                        href="https://wa.me/123456789" // Placeholder WhatsApp
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-[1.5] py-4 rounded-xl font-bold bg-primary text-slate-950 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 text-sm"
                                    >
                                        <MessageCircle size={18} />
                                        {t.pricing.purchaseModal.cta}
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

export default Pricing;
