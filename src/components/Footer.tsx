import { Car, Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <a href="#" className="flex items-center gap-2 group w-fit">
                            <div className="bg-primary p-2 rounded-xl group-hover:scale-110 transition-transform">
                                <Car className="text-slate-950 w-6 h-6" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter text-white">
                                CLEAN<span className="text-primary italic">RIDE</span>
                            </span>
                        </a>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            {t.footer.description}
                        </p>
                        <div className="flex gap-4">
                            {[
                                { Icon: Facebook, href: 'https://facebook.com' },
                                { Icon: Instagram, href: 'https://instagram.com' },
                                { Icon: Twitter, href: 'https://twitter.com' },
                                { Icon: Youtube, href: 'https://youtube.com' }
                            ].map(({ Icon, href }, i) => (
                                <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-slate-950 transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">{t.footer.quickLinks}</h4>
                        <ul className="space-y-4">
                            {t.footer.links.map((link, i) => {
                                const hrefs = ['#', '#services', '#gallery', '#pricing', '#pricing', 'tel:+123456789'];
                                return (
                                    <li key={link}>
                                        <a href={hrefs[i] || '#'} className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">
                                            {link}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold mb-6">{t.footer.ourServices}</h4>
                        <ul className="space-y-4">
                            {t.footer.services.map((link) => (
                                <li key={link}>
                                    <a href="#services" className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-6">
                        <h4 className="text-white font-bold mb-6">{t.footer.contactInfo}</h4>
                        <div className="flex items-start gap-3">
                            <MapPin className="text-primary shrink-0" size={20} />
                            <p className="text-slate-500 text-sm">123 Detail Drive, Auto City, AC 45678</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="text-primary shrink-0" size={20} />
                            <p className="text-slate-500 text-sm">+1 (555) 123-4567</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="text-primary shrink-0" size={20} />
                            <p className="text-slate-500 text-sm">hello@cleanride.com</p>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-600 text-xs">
                        {t.footer.rights}
                    </p>
                    <div className="flex gap-8 text-xs text-slate-600">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
