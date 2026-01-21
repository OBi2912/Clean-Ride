import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const images = [
    { src: '/gallery/detail-1.png', alt: 'Premium Foam Wash' },
    { src: '/gallery/detail-2.png', alt: 'Interior Steam Cleaning' },
    { src: '/gallery/detail-3.png', alt: 'Ceramic Coating Application' },
    { src: '/gallery/detail-4.png', alt: 'Perfect Water Beading' },
    { src: '/gallery/detail-5.png', alt: 'Automated Precision Wash' },
    { src: '/gallery/detail-6.png', alt: 'Luxury Showroom Results' },
];

const Gallery = () => {
    const { t } = useLanguage();

    return (
        <section id="gallery" className="py-24 bg-slate-950">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 bg-primary/20 text-primary rounded-full text-xs font-bold tracking-widest uppercase mb-4 border border-primary/30"
                    >
                        {t.gallery.badge}
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4">
                        {t.gallery.title} <span className="text-primary italic">{t.gallery.titleAccent}</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto">
                        {t.gallery.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative aspect-square rounded-[2rem] overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                                <p className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {image.alt}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
