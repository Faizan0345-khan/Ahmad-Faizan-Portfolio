/* =========================================
   ICON HELPERS
   ========================================= */
function renderIcons(root = document) {
    if (window.lucide) {
        lucide.createIcons({
            attrs: { 'stroke-width': 2 },
            nameAttr: 'data-lucide',
            icons: {
                ...lucide.icons,
                ...(window.lucideLab ? window.lucideLab.icons : {})
            }
        });
    }
}

/* =========================================
   DATA
   ========================================= */
const appImages = {
    medlectures: [
        "assets/images/page 1.png",
        "assets/images/page 2.png",
        "assets/images/page3.png",
        "assets/images/page 4.png"
    ],
    pinchme: [
        "assets/images/1p.jpeg",
        "assets/images/2p.jpeg",
        "assets/images/3p.jpeg",
        "assets/images/4p.jpeg"
    ]
};

const projectsData = {
    medlectures: {
        title: "MedLecturesWalah", icon: "🎓",
        tech: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Realtime"],
        description: "Medical education platform like Udemy for healthcare students.",
        fullDescription: "This app helps medical students access high-quality video lectures anytime, anywhere. Features include: user authentication, lecture categorization, progress tracking, bookmarks, and real-time sync across devices.",
        isFlutter: true, images: appImages.medlectures
    },
    pinchme: {
        title: "PinchMe", icon: "⏰",
        tech: ["Flutter", "Dart", "Supabase", "Riverpod", "Notifications"],
        description: "Smart daily task manager that 'pinches' you with reminders.",
        fullDescription: "PinchMe is a productivity app that helps users stay on top of their daily tasks. Features include: task creation with priorities, recurring reminders, push notifications, progress analytics, and real-time sync.",
        isFlutter: true, images: appImages.pinchme
    },
    supabase: {
        title: "Supabase + PostgreSQL Expertise", icon: "🗄️",
        tech: ["PostgreSQL", "Supabase", "RLS", "Realtime", "Edge Functions"],
        description: "Implemented realtime subscriptions, row level security, relational schemas.",
        fullDescription: "Deep expertise in Supabase and PostgreSQL including: designing normalized database schemas, implementing Row Level Security (RLS) policies, setting up realtime subscriptions.",
        isFlutter: false
    },
    netflix: {
        title: "Netflix Clone", icon: "🎬",
        tech: ["React", "Node.js", "REST API", "GSAP"],
        description: "Full-stack streaming platform with dynamic data fetching.",
        fullDescription: "A complete full-stack replica of Netflix featuring responsive design, smooth animations, dynamic row layouts, and a backend API to serve movie data and handle user authentication.",
        github: "https://github.com/Faizan0345-khan/netflix-clone",
        live: "https://faizan0345-khan.github.io/netflix-clone/", isWeb: true
    },
    titch: {
        title: "Titch Button", icon: "🛒",
        tech: ["React", "Express", "MongoDB", "Tailwind"],
        description: "E-commerce platform featuring secure user login and database-driven catalog.",
        fullDescription: "An interactive e-commerce platform built with React and Express. Features include: dynamic product cards, user authentication, a functional shopping cart, and a MongoDB backend for managing inventory.",
        github: "https://github.com/Faizan0345-khan/titch-button",
        live: "https://faizan0345-khan.github.io/Titch-World-v1/", isWeb: true
    },
    gamesaga: {
        title: "Game Saga", icon: "🎮",
        tech: ["Next.js", "PostgreSQL", "GSAP", "Tailwind"],
        description: "Gaming portal with CMS for dynamic content management.",
        fullDescription: "A stunning gaming portal website with an immersive hero section, game card gallery, and a custom CMS connected to a PostgreSQL database to manage game releases and user reviews.",
        github: "https://github.com/Faizan0345-khan/game-saga",
        live: "https://faizan0345-khan.github.io/Game-Saga-Website-Template/", isWeb: true
    },
    shopiflyz: {
        title: "Shopiflyz", icon: "🛍️",
        tech: ["Node.js", "Prisma", "PostgreSQL", "React"],
        description: "Scalable ecommerce backend with inventory management.",
        fullDescription: "A complete e-commerce architecture featuring a Node.js backend, Prisma ORM, and PostgreSQL. Includes advanced product filtering, secure checkout workflows, and a React frontend.",
        github: "https://github.com/Faizan0345-khan/shopiflyz",
        live: "https://faizan0345-khan.github.io/Shopiflyz-faizan/", isWeb: true
    },
    NexaStructure: {
        title: "NexaStructure", icon: "🏗️",
        tech: ["React", "Supabase", "TailwindCSS"],
        description: "Corporate architectural platform with secure admin dashboard.",
        fullDescription: "A modern and responsive architectural website developed to showcase projects. Features a secure Supabase authentication system and an admin dashboard to manage client inquiries and construction solutions.",
        github: "https://github.com/Faizan0345-khan",
        live: "https://nexastructure.com/", isWeb: true
    },
   Khanans: {
    title: "Khanans",
    icon: "🛍️",
    tech: ["React", "Supabase", "TailwindCSS"], // or ["HTML/CSS", "JavaScript", "Supabase"]
    description: "Luxury fragrance e-commerce store with a custom Supabase admin dashboard.",
    fullDescription: "A modern, responsive e-commerce platform for Khanans, a luxury fragrance house based in Pakistan. Built with a custom storefront and a secure Supabase-powered admin dashboard for managing products, orders, payments, and customer reviews. Includes real-time order email notifications via Supabase Edge Functions and Resend, manual payment verification, and automated courier tracking workflows.",
    github: "https://github.com/Faizan0345-khan",
    live: "https://khanans.shop/", isWeb: true
},
    "figma-ui": {
        title: "UI/UX Design", icon: "🎨",
        tech: ["Figma", "UI/UX", "Prototyping", "Wireframing"],
        description: "High-fidelity designs and interactive prototypes.",
        fullDescription: "I am actively expanding my skills into UI/UX design using Figma. This section will soon showcase high-fidelity full-stack application interfaces, design systems, and interactive prototypes for upcoming projects.",
        isWeb: true // Uses the web layout but we will handle empty links below
    }
};

/* =========================================
   CAROUSEL
   ========================================= */
let currentCarouselIndex = 0;
let currentCarouselImages = [];

function createImageCarousel(images) {
    currentCarouselImages = images;
    currentCarouselIndex = 0;
    return `
        <div class="image-carousel">
            <div class="carousel-container">
                <button class="carousel-btn prev" onclick="changeImage(-1)" aria-label="Previous">
                    <i data-lucide="chevron-left"></i>
                </button>
                <img class="carousel-image" id="carouselImage" src="${images[0]}" alt="App screenshot">
                <button class="carousel-btn next" onclick="changeImage(1)" aria-label="Next">
                    <i data-lucide="chevron-right"></i>
                </button>
            </div>
            <div class="carousel-dots">
                ${images.map((_, idx) => `<div class="carousel-dot ${idx === 0 ? 'active' : ''}" onclick="goToImage(${idx})"></div>`).join('')}
            </div>
            <div class="carousel-caption"><i data-lucide="smartphone"></i> ${images.length} screens</div>
        </div>
    `;
}

window.changeImage = function (direction) {
    if (!currentCarouselImages.length) return;
    currentCarouselIndex = (currentCarouselIndex + direction + currentCarouselImages.length) % currentCarouselImages.length;
    const img = document.getElementById('carouselImage');
    if (img) img.src = currentCarouselImages[currentCarouselIndex];
    document.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
        idx === currentCarouselIndex ? dot.classList.add('active') : dot.classList.remove('active');
    });
};

window.goToImage = function (index) {
    currentCarouselIndex = index;
    const img = document.getElementById('carouselImage');
    if (img) img.src = currentCarouselImages[currentCarouselIndex];
    document.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
        idx === currentCarouselIndex ? dot.classList.add('active') : dot.classList.remove('active');
    });
};

/* =========================================
   MODAL
   ========================================= */
const modal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.modal-close');

function openModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    if (project.isFlutter && project.images) {
        modalContent.innerHTML = `
            <div class="modal-two-column">
                <div class="modal-left">${createImageCarousel(project.images)}</div>
                <div class="modal-right">
                    <div class="modal-icon"><i data-lucide="smartphone"></i></div>
                    <div>
                        <span class="modal-title">${project.title}</span>
                        <span class="modal-subtitle">Flutter App</span>
                    </div>
                    <div class="modal-tech">${project.tech.map(t => `<span>${t}</span>`).join('')}</div>
                    <div class="modal-desc">
                        <strong>${project.description}</strong><br><br>${project.fullDescription}
                    </div>
                    <div class="modal-links">
                        <button class="btn btn-secondary" disabled style="opacity:0.5; cursor:not-allowed;">
                            <i data-lucide="lock"></i> Private Repo
                        </button>
                    </div>
                    <div class="app-badge-container">
                        <span class="app-badge-icon"><i data-lucide="smartphone"></i> Cross-Platform</span>
                        <span class="app-badge-icon"><i data-lucide="cloud"></i> Supabase</span>
                        <span class="app-badge-icon"><i data-lucide="bell"></i> Real-time</span>
                    </div>
                </div>
            </div>`;
    } else if (project.isWeb) {
        // Check if the Figma project is clicked (it has no links yet)
        let linksHTML = "";
        if (project.github || project.live) {
            linksHTML = `
                <div class="modal-links">
                    ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn-secondary"><i data-lucide="github"></i> GitHub</a>` : ''}
                    ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener" class="btn btn-primary"><i data-lucide="external-link"></i> Live Demo</a>` : ''}
                </div>`;
        } else {
            linksHTML = `
                <div class="modal-links">
                    <button class="btn btn-secondary" disabled style="opacity:0.7; cursor:not-allowed;">
                        <i data-lucide="clock"></i> Project Coming Soon
                    </button>
                </div>`;
        }

        modalContent.innerHTML = `
            <div class="modal-icon"><i data-lucide="${projectId === 'figma-ui' ? 'figma' : 'globe'}"></i></div>
            <div class="modal-title">${project.title}</div>
            <div class="modal-subtitle">${projectId === 'figma-ui' ? 'UI/UX Design' : 'Full-Stack Web Project'}</div>
            <div class="modal-tech">${project.tech.map(t => `<span>${t}</span>`).join('')}</div>
            <div class="modal-desc">
                <strong>${project.description}</strong><br><br>${project.fullDescription}
            </div>
            ${linksHTML}`;
    } else {
        modalContent.innerHTML = `
            <div class="modal-icon"><i data-lucide="database"></i></div>
            <div class="modal-title">${project.title}</div>
            <div class="modal-subtitle">Backend Expertise</div>
            <div class="modal-tech">${project.tech.map(t => `<span>${t}</span>`).join('')}</div>
            <div class="modal-desc">
                <strong>${project.description}</strong><br><br>${project.fullDescription}
            </div>`;
    }

    renderIcons(modalContent); // render Lucide icons inside injected HTML
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentCarouselImages = [];
}

document.querySelectorAll('.project-card[data-project]').forEach(card => {
    card.addEventListener('click', () => openModal(card.getAttribute('data-project')));
});

closeModal.addEventListener('click', closeModalFunc);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModalFunc(); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') closeModalFunc();
});

/* =========================================
   THEME SWITCH
   ========================================= */
const themeCheckbox = document.getElementById('themeCheckbox');
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeCheckbox.checked = true;
}
themeCheckbox.addEventListener('change', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

/* =========================================
   GSAP ANIMATIONS
   ========================================= */
gsap.registerPlugin(ScrollTrigger);
gsap.from('.hero-content', { opacity: 0, y: 50, duration: 1 });
gsap.from('.profile-wrapper', { opacity: 0, scale: 0.8, duration: 1 });
gsap.utils.toArray('.project-card').forEach(card => {
    gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 90%' },
        opacity: 0, y: 40, duration: 0.8
    });
});

/* =========================================
   CONTACT FORM
   ========================================= */
const contactForm = document.getElementById('portfolioContactForm');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents the page from refreshing
        alert('✅ Thanks! Ahmad Faizan will respond within 24 hours.');
        contactForm.reset(); // Clears the form after sending
    });
}

/* =========================================
   DOWNLOAD CV FIX
   ========================================= */
// Find the button that contains the text "Download CV" and attach the download event
document.querySelectorAll('.btn').forEach(btn => {
    if (btn.textContent.includes('Download CV')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Stop the '#' from jumping the page to the top
            const cvUrl = 'Ahmad_Faizan_CV.pdf'; // Path to your actual PDF file
            
            // Create a temporary <a> element to trigger the download
            const downloadLink = document.createElement('a');
            downloadLink.href = cvUrl;
            downloadLink.download = 'Ahmad_Faizan_CV.pdf';
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        });
    }
});

/* =========================================
   CUSTOM CURSOR
   ========================================= */
if (window.innerWidth > 768) {
    const ring = document.querySelector('.cursor-ring');
    const dot = document.querySelector('.cursor-dot');
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function animate() {
        ringX += (mouseX - ringX) * 0.14;
        ringY += (mouseY - ringY) * 0.14;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animate);
    }
    animate();

    document.querySelectorAll('a, button, .project-card, .skill-tag, input, textarea, select').forEach(el => {
        el.addEventListener('mouseenter', () => {
            ring.classList.add('hover');
            dot.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            ring.classList.remove('hover');
            dot.classList.remove('hover');
        });
    });
}

/* =========================================
   INIT LUCIDE ICONS
   ========================================= */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => renderIcons());
} else {
    renderIcons();
}
