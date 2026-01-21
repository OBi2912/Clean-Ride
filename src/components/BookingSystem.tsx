import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Mail, Car, ChevronRight, CheckCircle2, List, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const BookingSystem = () => {
    const { t } = useLanguage();
    const [step, setStep] = useState(1);
    const [showAppointments, setShowAppointments] = useState(false);
    const [appointments, setAppointments] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        serviceIndex: -1,
        date: '',
        time: '',
        name: '',
        email: '',
        vehicle: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Load appointments from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('cleanride_bookings');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Migrate old data if necessary
            const migrated = parsed.map((app: any) => {
                if (app.serviceIndex === undefined && app.service) {
                    const esServices = ['Lavado Express', 'Detallado Plata', 'Oro Premium', 'Recubrimiento Cerámico', 'Limpieza Profunda Interior'];
                    const enServices = ['Express Wash', 'Silver Detail', 'Gold Premium', 'Ceramic Coating', 'Interior Deep Clean'];
                    const idx = esServices.indexOf(app.service) !== -1 ? esServices.indexOf(app.service) : enServices.indexOf(app.service);
                    return { ...app, serviceIndex: idx };
                }
                return app;
            });
            setAppointments(migrated);
        }
    }, []);

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call and save to localStorage
        setTimeout(() => {
            const newAppointment = { ...formData, id: Date.now() };
            const updatedAppointments = [newAppointment, ...appointments];
            setAppointments(updatedAppointments);
            localStorage.setItem('cleanride_bookings', JSON.stringify(updatedAppointments));

            setIsSubmitting(false);
            setIsSuccess(true);
        }, 2000);
    };

    const services = t.booking.services;

    const times = [
        '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM'
    ];

    return (
        <section id="booking" className="py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <div className="glass-premium rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-5">
                        {/* Sidebar Info */}
                        <div className="lg:col-span-2 bg-slate-900/50 p-12 border-b lg:border-b-0 lg:border-r border-white/5">
                            <h2 className="text-3xl font-black text-white mb-6 tracking-tighter">
                                {t.booking.title} <br />
                                <span className="text-primary italic">{t.booking.titleAccent}</span>
                            </h2>
                            <p className="text-slate-400 text-sm leading-relaxed mb-8">
                                {t.booking.subtitle}
                            </p>

                            <div className="space-y-6 mb-10">
                                {[
                                    { icon: Car, text: t.booking.steps[0] },
                                    { icon: Calendar, text: t.booking.steps[1] },
                                    { icon: User, text: t.booking.steps[2] },
                                ].map((item, i) => (
                                    <div key={i} className={`flex items-center gap-4 transition-colors ${step > i + 1 ? 'text-primary' : step === i + 1 && !showAppointments ? 'text-white' : 'text-slate-600'}`}>
                                        <div className={`p-2 rounded-lg ${step > i + 1 ? 'bg-primary/20' : step === i + 1 && !showAppointments ? 'bg-primary' : 'bg-slate-800'}`}>
                                            <item.icon size={18} className={step === i + 1 && step <= 3 && !showAppointments ? 'text-slate-950' : ''} />
                                        </div>
                                        <span className="text-sm font-bold uppercase tracking-wider">{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setShowAppointments(!showAppointments)}
                                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${showAppointments
                                    ? 'bg-primary text-slate-950'
                                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                                    }`}
                            >
                                {showAppointments ? (
                                    <><Calendar size={18} /> {t.booking.backToBooking}</>
                                ) : (
                                    <><List size={18} /> {t.booking.viewAppointments}</>
                                )}
                            </button>
                        </div>

                        {/* Form/List Area */}
                        <div className="lg:col-span-3 p-12 bg-slate-950/20">
                            <AnimatePresence mode="wait">
                                {showAppointments ? (
                                    <motion.div
                                        key="appointments"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="h-full"
                                    >
                                        <h3 className="text-2xl font-black text-white mb-8 tracking-tighter uppercase">{t.booking.appointmentsTitle}</h3>
                                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                            {appointments.length === 0 ? (
                                                <p className="text-slate-500 italic text-center py-10">{t.booking.noAppointments}</p>
                                            ) : (
                                                appointments.map((app) => (
                                                    <div key={app.id} className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-primary/30 transition-all group">
                                                        <div className="flex justify-between items-start mb-3">
                                                            <div>
                                                                <h4 className="text-primary font-bold">{services[app.serviceIndex] || t.booking.services[0]}</h4>
                                                                <p className="text-white text-sm font-medium">{app.name}</p>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="text-slate-400 text-xs flex items-center gap-1 justify-end">
                                                                    <Calendar size={12} /> {app.date}
                                                                </p>
                                                                <p className="text-slate-400 text-xs flex items-center gap-1 justify-end">
                                                                    <Clock size={12} /> {app.time}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="pt-3 border-t border-white/5 flex items-center gap-3">
                                                            <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-500">
                                                                <Car size={10} /> {app.vehicle}
                                                            </div>
                                                            <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-500">
                                                                <Mail size={10} /> {app.email}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </motion.div>
                                ) : isSuccess ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="h-full flex flex-col items-center justify-center text-center py-10"
                                    >
                                        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                                            <CheckCircle2 size={48} />
                                        </div>
                                        <h3 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase">{t.booking.success.title}</h3>
                                        <p className="text-slate-400 mb-8 whitespace-pre-line">
                                            {t.booking.success.message
                                                .replace('{email}', formData.email)
                                                .replace('{date}', formData.date)
                                                .replace('{time}', formData.time)}
                                        </p>
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => { setStep(1); setIsSuccess(false); }}
                                                className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl font-bold transition-all border border-white/10"
                                            >
                                                {t.booking.success.button}
                                            </button>
                                            <button
                                                onClick={() => { setIsSuccess(false); setShowAppointments(true); }}
                                                className="bg-primary text-slate-950 px-8 py-3 rounded-xl font-bold transition-all hover:bg-primary/90"
                                            >
                                                {t.booking.viewAppointments}
                                            </button>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key={step}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        onSubmit={step === 3 ? handleSubmit : (e) => e.preventDefault()}
                                        className="space-y-8"
                                    >
                                        {step === 1 && (
                                            <div className="space-y-6">
                                                <label className="block">
                                                    <span className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-3 block">{t.booking.labels.service}</span>
                                                    <div className="grid grid-cols-1 gap-3">
                                                        {services.map((s, idx) => (
                                                            <button
                                                                key={s}
                                                                type="button"
                                                                onClick={() => setFormData(p => ({ ...p, serviceIndex: idx }))}
                                                                className={`w-full text-left p-4 rounded-xl border transition-all ${formData.serviceIndex === idx
                                                                    ? 'bg-primary/20 border-primary text-primary'
                                                                    : 'bg-white/5 border-white/5 text-slate-300 hover:border-white/20'
                                                                    }`}
                                                            >
                                                                {s}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </label>
                                            </div>
                                        )}

                                        {step === 2 && (
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-3 block">{t.booking.labels.date}</label>
                                                    <input
                                                        type="date"
                                                        name="date"
                                                        value={formData.date}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-primary transition-all"
                                                        required
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-3 block">{t.booking.labels.time}</label>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        {times.map(t => (
                                                            <button
                                                                key={t}
                                                                type="button"
                                                                onClick={() => setFormData(p => ({ ...p, time: t }))}
                                                                className={`p-3 rounded-xl border text-sm transition-all ${formData.time === t
                                                                    ? 'bg-primary/20 border-primary text-primary'
                                                                    : 'bg-white/5 border-white/5 text-slate-300 hover:border-white/20'
                                                                    }`}
                                                            >
                                                                {t}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {step === 3 && (
                                            <div className="space-y-6">
                                                <div className="grid grid-cols-1 gap-6">
                                                    <div>
                                                        <label className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-3 block">{t.booking.labels.name}</label>
                                                        <div className="relative">
                                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                                            <input
                                                                type="text"
                                                                name="name"
                                                                value={formData.name}
                                                                onChange={handleInputChange}
                                                                placeholder={t.booking.placeholders.name}
                                                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 text-white focus:outline-none focus:border-primary"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-3 block">{t.booking.labels.email}</label>
                                                        <div className="relative">
                                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                                            <input
                                                                type="email"
                                                                name="email"
                                                                value={formData.email}
                                                                onChange={handleInputChange}
                                                                placeholder={t.booking.placeholders.email}
                                                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 text-white focus:outline-none focus:border-primary"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-3 block">{t.booking.labels.vehicle}</label>
                                                        <div className="relative">
                                                            <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                                            <input
                                                                type="text"
                                                                name="vehicle"
                                                                value={formData.vehicle}
                                                                onChange={handleInputChange}
                                                                placeholder={t.booking.placeholders.vehicle}
                                                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 text-white focus:outline-none focus:border-primary"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="pt-6 flex gap-4">
                                            {step > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={prevStep}
                                                    className="flex-1 py-4 border border-white/10 rounded-2xl font-bold text-slate-400 hover:bg-white/5 transition-all"
                                                >
                                                    {t.booking.buttons.back}
                                                </button>
                                            )}
                                            {step < 3 ? (
                                                <button
                                                    type="button"
                                                    onClick={nextStep}
                                                    disabled={step === 1 ? formData.serviceIndex === -1 : step === 2 ? (!formData.date || !formData.time) : false}
                                                    className="flex-[2] py-4 bg-primary text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    {t.booking.buttons.continue}
                                                    <ChevronRight size={20} />
                                                </button>
                                            ) : (
                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting || !formData.name || !formData.email || !formData.vehicle}
                                                    className="flex-[2] py-4 bg-primary text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50"
                                                >
                                                    {isSubmitting ? t.booking.buttons.processing : t.booking.buttons.complete}
                                                </button>
                                            )}
                                        </div>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingSystem;
