

const translations = {
            tr: {
                menu_home: "Ana Sayfa",
                menu_services: "Hizmetlerimiz",
                menu_about: "Hakkımda",
                menu_contact: "İletişim",
                hero_greeting: "Merhaba, Ben",
                hero_desc_role: "Full Stack Developer", 
                hero_desc: "Web, Mobil ve Python Çözümleri.",
                hero_btn: "Neler Yapıyorum?",
                services_title: "Hizmetlerimiz",
                serv_web_title: "Web Geliştirme",
                serv_web_desc: "HTML5, CSS3 ve JavaScript kullanarak modern, hızlı ve responsive web siteleri tasarlıyorum.",
                serv_mobile_title: "Mobil Uygulama",
                serv_mobile_desc: "React Native ile hem iOS hem de Android uyumlu, yüksek performanslı mobil uygulamalar geliştiriyorum.",
                serv_python_title: "Python & Otomasyon",
                serv_python_desc: "Python ile veri analizi, otomasyon botları ve güçlü backend sistemleri kuruyorum.",
                about_title: "Profesyonel Özet",
                cv_intro_title: "Yazılım Geliştirici & Full Stack Uzmanı",
                cv_intro_text: "5+ yıllık profesyonel deneyime sahip bir Full Stack Software Developer olarak; modern web uygulamaları, mobil çözümler ve ölçeklenebilir backend sistemleri geliştiriyorum.Kullanıcı deneyimini merkeze alan, performanslı, güvenli ve sürdürülebilir yazılım çözümleri üretmeye odaklanıyorum.Frontend tarafında HTML5, CSS3, JavaScript ve React Native ile modern ve responsive arayüzler tasarlarken; backend ve otomasyon süreçlerinde Python ve Java ile güçlü, yüksek performanslı sistemler inşa ediyorum.Kurumsal projelerden bireysel girişimlere kadar farklı ölçeklerde projelerde, iş hedeflerini teknik çözümlere dönüştürme konusunda aktif rol alıyorum.Teknik bilgiyle birlikte; problem çözme, analitik düşünme ve proje sahipliği konularında güçlü bir yaklaşım benimsiyorum.Amacım yalnızca yazılım geliştirmek değil, işinize gerçek değer katan dijital ürünler ortaya koymaktır.",
                cv_skills_title: "TEKNİK YETKİNLİKLER",
                contact_title: "İletişime Geç",
                contact_desc: "Projelerinizi hayata geçirmek için buradayım.",
                contact_btn: "GÖNDER",
                serv_java_title: "Java Backend",
                serv_java_desc: "Java kullanarak ölçeklenebilir, yüksek performanslı kurumsal uygulamalar ve mikroservisler geliştiriyorum.",
                
            
                contact_name_placeholder: "Adınız",
                contact_email_placeholder: "E-posta Adresiniz",
                contact_message_placeholder: "Mesajınız",

                /* SELECT ÇEVİRİLERİ */
                select_subject_placeholder: "Hizmet Seçin",
                select_web_dev: "Web Geliştirme",
                select_mobile_app: "Mobil Uygulama",
                select_automation: "Python & Otomasyon",
                  

                    projects_title: "Projeler",
                    process_title: "Çalışma Süreci",
                    tech_title: "Teknoloji Altyapısı",
                    blog_title: "Bilgi & Yazılar",

                                                 
                    hero_title: "Modern Yazılım Çözümleri",
                    hero_role: "Web • Mobil • Java • Python",
                    hero_cta: "Neler Yapıyorum?",

                    
                    
                
            },
            en: {
                menu_home: "Home",
                menu_services: "Services",
                menu_about: "About",
                menu_contact: "Contact",
                
                hero_greeting: "Hello, I'm",
                hero_desc_role: "Full Stack Developer", 
                hero_desc: "Web, Mobile and Python Solutions.",
                hero_btn: "What I Do?",
                services_title: "My Services",
                serv_web_title: "Web Development",
                serv_web_desc: "I design modern, fast and responsive websites using HTML5, CSS3 and JavaScript.",
                serv_mobile_title: "Mobile App",
                serv_mobile_desc: "I develop high-performance mobile applications compatible with iOS and Android using React Native.",
                serv_python_title: "Python & Automation",
                serv_python_desc: "I build data analysis tools, automation bots, and robust backend systems using Python.",
                about_title: "Professional Summary",
                cv_intro_title: "Software Developer & Full Stack Specialist",
                cv_intro_text: "I am a Full Stack Software Developer with over 5+ years of professional experience, specializing in building modern web applications, mobile solutions, and scalable backend systems.I focus on delivering high-performance, secure, and user-centered digital products that create real business value.On the frontend, I design modern and responsive interfaces using HTML5, CSS3, JavaScript, and React Native.On the backend and automation side, I develop robust and scalable systems with Python and Java, ensuring reliability and performance at enterprise level.I have hands-on experience working on projects of various scales, from individual startups to corporate-level applications, translating business requirements into efficient technical solutions.Beyond coding, I bring strong skills in problem-solving, analytical thinking, and end-to-end project ownership.",
                cv_skills_title: "TECHNICAL SKILLS",
                contact_title: "Get in Touch",
                contact_desc: "I am here to bring your projects to life.",
                contact_btn: "SEND",
                serv_java_title: "Java Backend",
                serv_java_desc: "I develop scalable, high-performance enterprise applications and microservices using Java.",

                /* PLACEHOLDERS */
                contact_name_placeholder: "Your Name",
                contact_email_placeholder: "Your Email Address",
                contact_message_placeholder: "Your Message",

                /* SELECT ÇEVİRİLERİ */
                select_subject_placeholder: "Select Service",
                select_web_dev: "Web Development",
                select_mobile_app: "Mobile App",
                select_automation: "Python & Automation",
                   

                    projects_title: "Projects",
                    process_title: "How I Work",
                    tech_title: "Technology Stack",
                    blog_title: "Knowledge & Articles",

                    
                    hero_title: "Modern Full Stack Software Solutions",
                    hero_role: "Web • Mobile • Java • Python",
                    hero_cta: "What I Do?",
                   
                 
            }
        };

        document.addEventListener("DOMContentLoaded", () => {

    
    let currentLang = "en";

    let roles = [];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let timeoutId;

    const body = document.body;
    const navbar = document.getElementById("navbar");
    const header = document.querySelector("header") || navbar;

    const navLinksWrapper = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");
    const hamburgerBtn = document.querySelector(".hamburger");
    const hamburgerIcon = document.querySelector(".hamburger i");

    const sections = document.querySelectorAll("section");

    const modeToggle = document.getElementById("modeToggle");
    const modeIcon = document.getElementById("modeIcon");

    const backTop = document.getElementById("backTop");
    const scrollProgress = document.getElementById("scrollProgress");

    const typingElement = document.getElementById("typing");

   
    function updateContent(lang) {
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    const value = translations[lang][key];

    if (!value) return;

    
    el.innerHTML = value;
  });
}


    window.switchLanguage = function () {
        currentLang = currentLang === "en" ? "tr" : "en";
        updateContent(currentLang);
        startTypingEffect(true);
    };

    
    window.toggleMenu = function () {
        if (!navLinksWrapper) return;

        navLinksWrapper.classList.toggle("active");
        body.classList.toggle("menu-open");

        hamburgerIcon?.classList.toggle("fa-bars");
        hamburgerIcon?.classList.toggle("fa-times");

        hamburgerBtn?.setAttribute(
            "aria-expanded",
            navLinksWrapper.classList.contains("active")
        );
    };

    /*DARK MODE*/
    const savedDark = localStorage.getItem("darkMode") === "true";
    if (savedDark) {
        body.classList.add("dark-mode");
        modeIcon?.classList.replace("fa-moon", "fa-sun");
    }

    modeToggle?.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        const isDark = body.classList.contains("dark-mode");

        modeIcon?.classList.toggle("fa-moon", !isDark);
        modeIcon?.classList.toggle("fa-sun", isDark);

        localStorage.setItem("darkMode", isDark);
    });

   
    function setRoles(lang) {
        roles = lang === "en"
            ? [
                "Modern Web Development 💻",
                "Java Enterprise Solutions ☕",
                "React Native Mobile App 📱",
                "Python Automation & Backend 🐍",
                "Full Stack Solutions ✨"
            ]
            : [
                "Modern Web Geliştirme 💻",
                "Java Kurumsal Çözümler ☕",
                "React Native Mobil Uygulama 📱",
                "Python Otomasyon & Backend 🐍",
                "Full Stack Çözümler ✨"
            ];
    }

    function type() {
        if (!roles.length || !typingElement) return;

        const text = roles[roleIndex];

        typingElement.textContent = isDeleting
            ? text.substring(0, charIndex--)
            : text.substring(0, charIndex++);

        typingSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === text.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 300;
        }

        timeoutId = setTimeout(type, typingSpeed);
    }

    function startTypingEffect(reset = false) {
        clearTimeout(timeoutId);
        setRoles(currentLang);

        if (reset) {
            roleIndex = 0;
            charIndex = 0;
            isDeleting = false;
            typingElement.textContent = "";
        }
        type();
    }

     
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        // Navbar
        navbar?.classList.toggle("shrink", scrollY > 50);
        header?.classList.toggle("scrolled", scrollY > 60);

        // Active link
        let current = "";
        sections.forEach(sec => {
            if (scrollY >= sec.offsetTop - 120) current = sec.id;
        });

        navItems.forEach(a => {
            a.classList.toggle(
                "active-nav",
                a.getAttribute("href") === `#${current}`
            );
        });

        // Back to top
        backTop?.classList.toggle("show", scrollY > 300);

        // Progress bar
        if (scrollProgress) {
            const height = document.documentElement.scrollHeight - window.innerHeight;
            scrollProgress.style.width = `${(scrollY / height) * 100}%`;
        }
    });

   
    

     
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll("section, .service-card, .about-card")
        .forEach(el => revealObserver.observe(el));

     
    const slides = document.querySelectorAll(".hero-slide");
    let slideIndex = 0;

    if (slides.length > 1) {
        setInterval(() => {
            slides[slideIndex].classList.remove("active");
            slideIndex = (slideIndex + 1) % slides.length;
            slides[slideIndex].classList.add("active");
        }, 6000);
    }

     
    document.querySelectorAll("a[href^='#']").forEach(link => {
        link.addEventListener("click", e => {
            const target = document.querySelector(link.getAttribute("href"));
            if (!target) return;

            e.preventDefault();
            body.classList.add("page-transition");

            setTimeout(() => {
                target.scrollIntoView({ behavior: "smooth" });
                body.classList.remove("page-transition");
            }, 200);
        });
    });

     
    updateContent(currentLang);
    startTypingEffect();
    console.log("✅ JS temiz, hatasız ve çalışıyor");
});

function switchLanguage() {
  currentLang = currentLang === "en" ? "tr" : "en";

  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    if (translations[currentLang][key]) {
      el.innerHTML = translations[currentLang][key];
    }
  });
}
 
 
function updateContent(lang) {
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    if (!translations[lang][key]) return;

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = translations[lang][key];
    } else {
      el.innerHTML = translations[lang][key];
    }
  });
}

function switchLanguage() {
  currentLang = currentLang === "tr" ? "en" : "tr";
  updateContent(currentLang);
}

document.addEventListener("DOMContentLoaded", () => {
  updateContent("tr");
});
function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    const body = document.body;
    nav.classList.toggle('active');
    body.classList.toggle('menu-open');
}
let currentLang = "en";

document.addEventListener("DOMContentLoaded", () => {
  updateContent(currentLang);
});
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
