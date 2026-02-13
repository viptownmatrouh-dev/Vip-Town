// ══════════════════════════════════════════════════════════
// VIP TOWN - Bilingual Translation System (Arabic/English)
// ══════════════════════════════════════════════════════════

const translations = {
    ar: {
        // Top Bar
        topBar: {
            location: "Zaher Galal St. - مرسى مطروح"
        },

        // Navigation
        nav: {
            home: "الرئيسية",
            about: "من نحن",
            services: "خدماتنا",
            partners: "شركاء النجاح",
            methodology: "منهجيتنا",
            portfolio: "أعمالنا",
            testimonials: "آراء العملاء",
            team: "فريق العمل",
            blog: "المدونة",
            contact: "تواصل معنا",
            requestService: "طلب خدمة"
        },

        // Services Dropdown
        servicesDropdown: {
            marketing: "استراتيجيات التسويق",
            ads: "إدارة الحملات الإعلانية",
            webDev: "تطوير المواقع والمتاجر",
            branding: "الهوية البصرية والمحتوى",
            socialMedia: "إدارة السوشيال ميديا",
            growth: "حلول النمو الرقمي",
            mobileApps: "تطبيقات الموبايل",
            businessSystems: "برامج إدارة الأعمال"
        },

        // Hero Section
        hero: {
            badge: "شريكك الرقمي الأول في مصر والخليج",
            title: "نبني",
            titleHighlight: "أنظمة نمو رقمية",
            titleEnd: "لعلامتك التجارية",
            subtitle: "نحن لا نقدّم خدمات فقط، بل نساعد الشركات والمؤسسات على تحقيق نمو فعلي وقابل للقياس باستخدام البيانات واستراتيجيات السوق.",
            ctaPrimary: "ابدأ نموك الآن",
            ctaSecondary: "شاهد أعمالنا"
        },

        // Stats
        stats: {
            team: "فريق عمل متخصص",
            experience: "سنة خبرة",
            projects: "مشروع مكتمل",
            clients: "عميل حول العالم"
        },

        // About Section
        about: {
            title: "نحن",
            titleHighlight: "VIP TOWN",
            titleEnd: "شريكك الرقمي الأول",
            p1: "نحن فريق من المبدعين والمتخصصين في مجال التسويق الرقمي وتطوير الأعمال. نعمل على بناء حضور رقمي قوي لعملائنا في مصر والخليج من خلال استراتيجيات مبنية على البيانات والابتكار.",
            p2: "نمتلك خبرة تمتد لأكثر من 15 عاماً في التسويق الإلكتروني، تصميم المواقع، إدارة السوشيال ميديا، وتطوير التطبيقات. نحن لا نقدم خدمات فقط، بل نبني شراكات حقيقية مع عملائنا لتحقيق النمو المستدام.",
            feature1: "تسويق مبني على البيانات",
            feature2: "فريق عمل متخصص ومحترف",
            feature3: "حلول مخصصة لكل عميل",
            feature4: "دعم فني على مدار الساعة",
            feature5: "أسعار تنافسية ومرنة",
            feature6: "سابقة أعمال قوية ومتنوعة",
            badge: "سنة خبرة"
        },

        // Services Section
        services: {
            title: "خدماتنا المتكاملة",
            subtitle: "حلول رقمية شاملة تناسب احتياجات السوق المصري والخليجي"
        },

        // Partners Section
        partners: {
            title: "شركاء النجاح",
            subtitle: "تشرفنا بالعمل مع نخبة من الشركات والعلامات التجارية"
        },

        // Team Section
        team: {
            title: "فريق العمل",
            subtitle: "نخبة من المتخصصين في التسويق الرقمي والتطوير"
        },

        // Methodology Section
        methodology: {
            title: "منهجية عملنا",
            subtitle: "4 مراحل نضمن بها تحقيق أفضل النتائج لعملائنا",
            step1Title: "التحليل",
            step1Subtitle: "Analyze",
            step1Desc: "دراسة السوق والمنافسين وتحليل الجمهور المستهدف بدقة",
            step2Title: "التخطيط",
            step2Subtitle: "Strategize",
            step2Desc: "بناء الاستراتيجية والأهداف ووضع خارطة طريق واضحة",
            step3Title: "التنفيذ",
            step3Subtitle: "Execute",
            step3Desc: "إدارة الحملات والمشاريع باحترافية عالية ومتابعة مستمرة",
            step4Title: "التحسين",
            step4Subtitle: "Optimize",
            step4Desc: "مراجعة النتائج والتطوير المستمر لتحقيق أعلى أداء"
        },

        // Portfolio Section
        portfolio: {
            title: "سابقة أعمالنا",
            subtitle: "نماذج من مشاريعنا الناجحة مع عملائنا"
        },

        // Testimonials Section
        testimonials: {
            title: "ماذا يقول عملاؤنا؟",
            subtitle: "آراء بعض عملائنا الذين نفخر بالعمل معهم"
        },

        // Blog Section
        blog: {
            title: "آخر المقالات",
            subtitle: "نصائح وأفكار لتطوير عملك الرقمي",
            readMore: "اقرأ المزيد"
        },

        // Service Request Form
        form: {
            title: "طلب خدمة",
            subtitle: "أخبرنا بتفاصيل مشروعك وسنتواصل معك في أقرب وقت",
            nameLabel: "الاسم الكامل *",
            namePlaceholder: "أدخل اسمك الكامل",
            phoneLabel: "رقم الهاتف / واتساب *",
            phonePlaceholder: "مثال: 01552212300",
            emailLabel: "البريد الإلكتروني",
            emailPlaceholder: "example@email.com",
            serviceLabel: "نوع الخدمة المطلوبة *",
            servicePlaceholder: "اختر نوع الخدمة...",
            detailsLabel: "تفاصيل المشروع *",
            detailsPlaceholder: "اشرح لنا فكرة مشروعك أو الخدمة التي تحتاجها بالتفصيل...",
            submitBtn: "إرسال طلب الخدمة",
            successTitle: "تم إرسال طلبك بنجاح!",
            successMessage: "سنتواصل معك في أقرب وقت ممكن. شكراً لثقتك في VIP TOWN"
        },

        // Footer
        footer: {
            description: "نحن شريكك الرقمي الأول. نساعدك على بناء حضور رقمي قوي في مصر والخليج من خلال استراتيجيات مبنية على البيانات والابتكار. نقدم حلول تسويقية متكاملة تحقق نتائج ملموسة.",
            quickLinks: "روابط سريعة",
            servicesTitle: "خدماتنا",
            contactTitle: "تواصل معنا",
            copyright: "© 2026",
            rights: "جميع الحقوق محفوظة."
        }
    },

    en: {
        // Top Bar
        topBar: {
            location: "Zaher Galal St. - Marsa Matrouh"
        },

        // Navigation
        nav: {
            home: "Home",
            about: "About Us",
            services: "Our Services",
            partners: "Success Partners",
            methodology: "Our Methodology",
            portfolio: "Our Work",
            testimonials: "Testimonials",
            team: "Our Team",
            blog: "Blog",
            contact: "Contact Us",
            requestService: "Request Service"
        },

        // Services Dropdown
        servicesDropdown: {
            marketing: "Marketing Strategies",
            ads: "Ad Campaign Management",
            webDev: "Website & Store Development",
            branding: "Branding & Content",
            socialMedia: "Social Media Management",
            growth: "Digital Growth Solutions",
            mobileApps: "Mobile Applications",
            businessSystems: "Business Management Systems"
        },

        // Hero Section
        hero: {
            badge: "Your First Digital Partner in Egypt & Gulf",
            title: "We Build",
            titleHighlight: "Digital Growth Systems",
            titleEnd: "For Your Brand",
            subtitle: "We don't just provide services, we help companies and institutions achieve real, measurable growth using data and market strategies.",
            ctaPrimary: "Start Your Growth Now",
            ctaSecondary: "View Our Work"
        },

        // Stats
        stats: {
            team: "Specialized Team",
            experience: "Years of Experience",
            projects: "Completed Projects",
            clients: "Clients Worldwide"
        },

        // About Section
        about: {
            title: "We are",
            titleHighlight: "VIP TOWN",
            titleEnd: "Your First Digital Partner",
            p1: "We are a team of creatives and specialists in digital marketing and business development. We build a strong digital presence for our clients in Egypt and the Gulf through data-driven and innovative strategies.",
            p2: "We have over 15 years of experience in digital marketing, web design, social media management, and app development. We don't just provide services, we build real partnerships with our clients to achieve sustainable growth.",
            feature1: "Data-Driven Marketing",
            feature2: "Professional Specialized Team",
            feature3: "Customized Solutions for Each Client",
            feature4: "24/7 Technical Support",
            feature5: "Competitive and Flexible Pricing",
            feature6: "Strong and Diverse Portfolio",
            badge: "Years Experience"
        },

        // Services Section
        services: {
            title: "Our Comprehensive Services",
            subtitle: "Complete digital solutions tailored to Egyptian and Gulf market needs"
        },

        // Partners Section
        partners: {
            title: "Success Partners",
            subtitle: "We are honored to work with elite companies and brands"
        },

        // Team Section
        team: {
            title: "Our Team",
            subtitle: "Elite specialists in digital marketing and development"
        },

        // Methodology Section
        methodology: {
            title: "Our Methodology",
            subtitle: "4 stages to ensure the best results for our clients",
            step1Title: "Analysis",
            step1Subtitle: "Analyze",
            step1Desc: "Market research, competitor analysis, and precise target audience study",
            step2Title: "Planning",
            step2Subtitle: "Strategize",
            step2Desc: "Building strategy and goals with a clear roadmap",
            step3Title: "Execution",
            step3Subtitle: "Execute",
            step3Desc: "Professional campaign and project management with continuous monitoring",
            step4Title: "Optimization",
            step4Subtitle: "Optimize",
            step4Desc: "Results review and continuous improvement for peak performance"
        },

        // Portfolio Section
        portfolio: {
            title: "Our Portfolio",
            subtitle: "Examples of our successful projects with our clients"
        },

        // Testimonials Section
        testimonials: {
            title: "What Our Clients Say?",
            subtitle: "Reviews from some of our clients we're proud to work with"
        },

        // Blog Section
        blog: {
            title: "Latest Articles",
            subtitle: "Tips and ideas to develop your digital business",
            readMore: "Read More"
        },

        // Service Request Form
        form: {
            title: "Request Service",
            subtitle: "Tell us about your project details and we'll contact you soon",
            nameLabel: "Full Name *",
            namePlaceholder: "Enter your full name",
            phoneLabel: "Phone / WhatsApp *",
            phonePlaceholder: "Example: 01552212300",
            emailLabel: "Email Address",
            emailPlaceholder: "example@email.com",
            serviceLabel: "Required Service Type *",
            servicePlaceholder: "Choose service type...",
            detailsLabel: "Project Details *",
            detailsPlaceholder: "Explain your project idea or the service you need in detail...",
            submitBtn: "Send Service Request",
            successTitle: "Your request has been sent successfully!",
            successMessage: "We will contact you as soon as possible. Thank you for your trust in VIP TOWN"
        },

        // Footer
        footer: {
            description: "We are your first digital partner. We help you build a strong digital presence in Egypt and the Gulf through data-driven and innovative strategies. We provide integrated marketing solutions that achieve tangible results.",
            quickLinks: "Quick Links",
            servicesTitle: "Our Services",
            contactTitle: "Contact Us",
            copyright: "© 2026",
            rights: "All rights reserved."
        }
    }
};

// Current language (default: Arabic)
let currentLang = localStorage.getItem('viptown_language') || 'ar';

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function () {
    applyLanguage(currentLang);
    updateLangButtons();
});

// Switch language function
function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('viptown_language', lang);
    applyLanguage(lang);
    updateLangButtons();
}

// Apply language to page
function applyLanguage(lang) {
    const html = document.documentElement;
    const t = translations[lang];

    // Update HTML attributes
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update page title
    if (lang === 'ar') {
        document.title = "VIP TOWN | أفضل شركة تسويق رقمي في الكويت ومصر والخليج";
    } else {
        document.title = "VIP TOWN | Best Digital Marketing Company in Kuwait, Egypt, Gulf";
    }

    // Update all data-translate elements
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        const keys = key.split('.');
        let value = t;

        for (let k of keys) {
            if (value && value[k] !== undefined) {
                value = value[k];
            }
        }

        if (typeof value === 'string') {
            if (el.hasAttribute('placeholder')) {
                el.setAttribute('placeholder', value);
            } else {
                el.textContent = value;
            }
        }
    });
}

// Update language button states
function updateLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
}
