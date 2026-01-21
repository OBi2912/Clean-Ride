
export const translations = {
    es: {
        nav: {
            home: 'Inicio',
            services: 'Servicios',
            gallery: 'Galería',
            pricing: 'Precios',
            booking: 'Reserva',
            bookNow: 'Reservar Ahora',
        },
        hero: {
            badge: 'LA EXPERIENCIA DEFINITIVA EN BRILLO',
            title: 'DALE A TU COCHE UN',
            titleAccent: 'CUIDADO REAL',
            description: 'Servicios premium de detallado y lavado de autos utilizando la última tecnología y productos ecológicos. Recuperamos ese brillo de exposición, garantizado.',
            ctaBook: 'Reservar Cita',
            ctaGallery: 'Ver Galería',
            features: {
                premium: 'Cuidado Premium',
                premiumDesc: 'Manejo experto',
                express: 'Servicio Express',
                expressDesc: 'Rápido y eficiente',
                deep: 'Limpieza Profunda',
                deepDesc: 'Cada rincón',
            },
        },
        services: {
            title: 'NUESTROS',
            titleAccent: 'SERVICIOS',
            subtitle: 'Desde retoques rápidos hasta detailing profesional, ofrecemos todo lo que necesitas para mantener tu vehículo en condiciones impecables.',
            popular: 'MÁS POPULAR',
            cta: 'Elegir Plan',
            items: [
                {
                    title: 'Lavado Express',
                    description: 'Una limpieza superficial rápida y eficiente que incluye baño de espuma, aclarado y secado a mano.',
                    features: ['Lavado con Espuma', 'Limpieza de Llantas', 'Secado a Mano'],
                },
                {
                    title: 'Detallado Plata',
                    description: 'Lavado exterior completo más brillo de neumáticos y aspirado interior para un aspecto renovado.',
                    features: ['Express +', 'Aspirado Interior', 'Acondicionado de Neumáticos'],
                },
                {
                    title: 'Oro Premium',
                    description: 'Detallado completo interior/exterior con lavado cítrico y protección ligera de cera líquida.',
                    features: ['Plata +', 'Encerado a Mano', 'Restauración de Molduras'],
                },
                {
                    title: 'Recubrimiento Cerámico',
                    description: 'Protección cerámica profesional de larga duración para un brillo y durabilidad inigualables.',
                    features: ['Protección 9H', 'Repelente de Agua', 'Escudo UV'],
                },
                {
                    title: 'Limpieza Profunda Interior',
                    description: 'Extracción profunda, limpieza a vapor y acondicionado de cuero para una cabina como nueva.',
                    features: ['Limpieza a Vapor', 'Eliminación de Manchas', 'Control de Olores'],
                },
                {
                    title: 'Pulido de Motor',
                    description: 'Limpieza y acondicionado profesional de los componentes del motor para entusiastas de los coches.',
                    features: ['Desengrasado', 'Pulido de Componentes', 'Revisión de Seguridad'],
                },
            ],
            purchaseModal: {
                title: '¿CÓMO COMPRAR?',
                subtitle: 'Sigue estos sencillos pasos para adquirir tu plan:',
                steps: [
                    'Selecciona el botón "Reservar Ahora" en el menú.',
                    'Elige el servicio correspondiente en el formulario.',
                    'Completa tus datos y selecciona fecha y hora.',
                    'Recibirás un correo de confirmación con los detalles de pago.',
                ],
                close: 'Cerrar',
                cta: 'Ir a Reservas',
            },
        },
        pricing: {
            badge: 'Planes de Suscripción',
            title: 'PROGRAMAS DE',
            titleAccent: 'MEMBRESÍA',
            subtitle: 'Únete al club Clean Ride y disfruta de beneficios exclusivos, calidad constante y ahorros significativos en cada visita.',
            recommended: 'RECOMENDADO',
            cta: 'Comenzar',
            month: 'mes',
            plans: [
                {
                    name: 'Básico',
                    desc: 'Perfecto para mantener limpio tu coche de diario.',
                    features: ['2 Lavados Express al mes', '1 Detallado Plata', '5% de descuento en extras', 'Programación prioritaria'],
                },
                {
                    name: 'Elite',
                    desc: 'El mejor valor para los entusiastas de los coches.',
                    features: ['4 Lavados Express al mes', '2 Detallados Plata', '1 Lavado Oro Premium', '15% de descuento en extras', 'Aroma interior gratis'],
                },
                {
                    name: 'Platinum',
                    desc: 'Servicio de guante blanco para vehículos de lujo.',
                    features: ['Lavados Express ilimitados', '4 Detallados Plata', '2 Lavados Oro Premium', '25% de descuento en extras', 'Opción de detallado a domicilio', 'Refuerzo Cerámico Anual'],
                },
            ],
            purchaseModal: {
                title: 'SUSCRIPCIÓN A MEMBRESÍA',
                subtitle: 'Estás a un paso de unirte a Clean Ride Elite. Sigue estas instrucciones:',
                steps: [
                    'Contacta a nuestro equipo vía WhatsApp o Teléfono.',
                    'Proporciona el nombre de la membresía deseada.',
                    'Realiza el pago del primer mes para activar tus beneficios.',
                    'Recibe tu tarjeta digital de miembro para uso inmediato.',
                ],
                close: 'Cerrar',
                cta: 'Contactar por WhatsApp',
                stepPrefix: 'PASO',
            },
        },
        booking: {
            title: '¿LISTO PARA UN',
            titleAccent: 'NUEVO LOOK?',
            subtitle: 'Programa tu cita en 3 sencillos pasos. Nuestro equipo profesional se encargará del resto.',
            steps: [
                'Elige tu servicio',
                'Elige fecha y hora',
                'Tus datos',
            ],
            success: {
                title: '¡RESERVA CONFIRMADA!',
                message: 'Hemos enviado un correo de confirmación a {email}. ¡Nos vemos el {date} a las {time}!',
                button: 'Reservar otro',
            },
            labels: {
                service: 'Seleccionar Servicio',
                date: 'Seleccionar Fecha',
                time: 'Seleccionar Hora',
                name: 'Nombre Completo',
                email: 'Correo Electrónico',
                vehicle: 'Modelo del Vehículo',
            },
            placeholders: {
                name: 'Juan Pérez',
                email: 'juan@ejemplo.com',
                vehicle: 'Tesla Model S',
            },
            buttons: {
                back: 'Volver',
                continue: 'Continuar',
                complete: 'Completar Reserva',
                processing: 'Procesando...',
            },
            services: [
                'Lavado Express', 'Detallado Plata', 'Oro Premium', 'Recubrimiento Cerámico', 'Limpieza Profunda Interior'
            ],
            viewAppointments: 'Ver Citas',
            backToBooking: 'Nueva Reserva',
            appointmentsTitle: 'CITAS PROGRAMADAS',
            noAppointments: 'No hay citas programadas aún.',
        },
        footer: {
            description: 'Brindando servicios de lavado y detallado de autos de la más alta calidad desde 2010. Tu satisfacción es nuestra máxima prioridad.',
            quickLinks: 'Enlaces Rápidos',
            links: ['Inicio', 'Servicios', 'Galería', 'Precios', 'Membresía', 'Contáctanos'],
            ourServices: 'Nuestros Servicios',
            services: ['Lavado Express', 'Detallado Completo', 'Recubrimiento Cerámico', 'Limpieza Profunda Interior', 'Pulido de Motor'],
            contactInfo: 'Información de Contacto',
            rights: '© 2027 Clean Ride. Todos los derechos reservados por OBi. Hecho con ❤️ para los amantes de los coches.',
        },
        gallery: {
            badge: 'PORTAFOLIO DE BRILLO',
            title: 'NUESTRA',
            titleAccent: 'GALERÍA',
            subtitle: 'Echa un vistazo a nuestros trabajos más recientes y descubre por qué somos líderes en cuidado automotriz.',
        }
    },
    en: {
        nav: {
            home: 'Home',
            services: 'Services',
            gallery: 'Gallery',
            pricing: 'Pricing',
            booking: 'Booking',
            bookNow: 'Book Now',
        },
        hero: {
            badge: 'THE ULTIMATE SHINE EXPERIENCE',
            title: 'GIVE YOUR CAR',
            titleAccent: 'ROYAL CARE',
            description: 'Premium detailing and car wash services using the latest technology and eco-friendly products. We bring back that showroom shine, guaranteed.',
            ctaBook: 'Book Appointment',
            ctaGallery: 'View Gallery',
            features: {
                premium: 'Premium Care',
                premiumDesc: 'Expert handling',
                express: 'Express Service',
                expressDesc: 'Fast & efficient',
                deep: 'Deep Clean',
                deepDesc: 'Every corner',
            },
        },
        services: {
            title: 'OUR',
            titleAccent: 'SERVICES',
            subtitle: 'From quick touch-ups to professional-grade detailing, we offer everything you need to keep your ride in pristine condition.',
            popular: 'MOST POPULAR',
            cta: 'Choose Plan',
            items: [
                {
                    title: 'Express Wash',
                    description: 'A quick and efficient surface clean including foam bath, rinse, and hand-dry.',
                    features: ['Foam Wash', 'Wheel Clean', 'Hand Dry'],
                },
                {
                    title: 'Silver Detail',
                    description: 'Complete exterior wash plus tire shine and internal vacuuming for a fresh look.',
                    features: ['Express +', 'Internal Vacuum', 'Tire Dressing'],
                },
                {
                    title: 'Gold Premium',
                    description: 'Full interior/exterior detailing with citrus wash and light liquid wax protection.',
                    features: ['Silver +', 'Hand Waxing', 'Trim Restoration'],
                },
                {
                    title: 'Ceramic Coating',
                    description: 'Long-lasting professional ceramic protection for unmatched shine and durability.',
                    features: ['9H Protection', 'Water Repellent', 'UV Shield'],
                },
                {
                    title: 'Interior Deep Clean',
                    description: 'Deep extraction, steam cleaning, and leather conditioning for a like-new cabin.',
                    features: ['Steam Clean', 'Stain Removal', 'Odor Control'],
                },
                {
                    title: 'Engine Bay Polish',
                    description: 'Professional cleaning and dressing of engine components for car enthusiasts.',
                    features: ['Degrease', 'Component Polish', 'Safety Checked'],
                },
            ],
            purchaseModal: {
                title: 'HOW TO PURCHASE?',
                subtitle: 'Follow these simple steps to acquire your plan:',
                steps: [
                    'Select the "Book Now" button in the menu.',
                    'Choose the corresponding service in the form.',
                    'Complete your details and select date and time.',
                    'You will receive a confirmation email with payment details.',
                ],
                close: 'Close',
                cta: 'Go to Booking',
            },
        },
        pricing: {
            badge: 'Subscription Plans',
            title: 'MEMBERSHIP',
            titleAccent: 'PROGRAMS',
            subtitle: 'Join the Clean Ride club and enjoy exclusive benefits, consistent quality, and significant savings on every visit.',
            recommended: 'RECOMMENDED',
            cta: 'Get Started',
            month: 'month',
            plans: [
                {
                    name: 'Starter',
                    desc: 'Perfect for keeping your commuter clean.',
                    features: ['2 Express Washes per month', '1 Silver Detail', '5% Discount on add-ons', 'Priority scheduling'],
                },
                {
                    name: 'Elite',
                    desc: 'The best value for car enthusiasts.',
                    features: ['4 Express Washes per month', '2 Silver Details', '1 Gold Premium Wash', '15% Discount on add-ons', 'Free interior scent'],
                },
                {
                    name: 'Platinum',
                    desc: 'White-glove service for luxury vehicles.',
                    features: ['Unlimited Express Washes', '4 Silver Details', '2 Gold Premium Washes', '25% Discount on add-ons', 'Mobile detailing option', 'Annual Ceramic Refresh'],
                },
            ],
            purchaseModal: {
                title: 'MEMBERSHIP ENROLLMENT',
                subtitle: "You're one step away from joining Clean Ride Elite. Follow these instructions:",
                steps: [
                    'Contact our team via WhatsApp or Phone.',
                    'Provide the name of the membership you want.',
                    'Complete the first month\'s payment to activate benefits.',
                    'Receive your digital member card for immediate use.',
                ],
                close: 'Close',
                cta: 'Contact on WhatsApp',
                stepPrefix: 'STEP',
            },
        },
        booking: {
            title: 'READY FOR A',
            titleAccent: 'NEW LOOK?',
            subtitle: 'Schedule your appointment in 3 easy steps. Our professional team will take care of the rest.',
            steps: [
                'Choose your service',
                'Pick a date & time',
                'Your details',
            ],
            success: {
                title: 'BOOKING CONFIRMED!',
                message: "We've sent a confirmation email to {email}. See you on {date} at {time}!",
                button: 'Book Another',
            },
            labels: {
                service: 'Select Service',
                date: 'Select Date',
                time: 'Select Time',
                name: 'Full Name',
                email: 'Email Address',
                vehicle: 'Vehicle Model',
            },
            placeholders: {
                name: 'John Doe',
                email: 'john@example.com',
                vehicle: 'Tesla Model S',
            },
            buttons: {
                back: 'Back',
                continue: 'Continue',
                complete: 'Complete Booking',
                processing: 'Processing...',
            },
            services: [
                'Express Wash', 'Silver Detail', 'Gold Premium', 'Ceramic Coating', 'Interior Deep Clean'
            ],
            viewAppointments: 'View Appointments',
            backToBooking: 'New Booking',
            appointmentsTitle: 'SCHEDULED APPOINTMENTS',
            noAppointments: 'No appointments scheduled yet.',
        },
        footer: {
            description: 'Providing the highest quality car wash and detailing services since 2010. Your satisfaction is our top priority.',
            quickLinks: 'Quick Links',
            links: ['Home', 'Services', 'Gallery', 'Pricing', 'Membership', 'Contact Us'],
            ourServices: 'Our Services',
            services: ['Express Wash', 'Full Detail', 'Ceramic Coating', 'Interior Deep Clean', 'Engine Polish'],
            contactInfo: 'Contact Info',
            rights: '© 2027 Clean Ride. All rights reserved By OBi. Built with ❤️ for car lovers.',
        },
        gallery: {
            badge: 'SHINE PORTFOLIO',
            title: 'OUR',
            titleAccent: 'GALLERY',
            subtitle: 'Take a look at our most recent work and discover why we are the leaders in automotive care.',
        }
    }
};

export type Language = 'es' | 'en';
export type TranslationType = typeof translations.es;
