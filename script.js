// ===================================
// Portfolio Data
// ===================================
const portfolioProjects = [
    {
        id: 1,
        title: "Tech Startup Blog Series",
        category: "blog",
        client: "TechVenture Inc.",
        date: "January 2024",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
        excerpt: "A comprehensive 12-part blog series covering industry trends, startup strategies, and innovation in technology.",
        description: "Created an engaging blog series that increased organic traffic by 250% and established thought leadership in the tech startup space. Each article was meticulously researched and optimized for SEO.",
        link: "#"
    },
    {
        id: 2,
        title: "E-commerce Product Descriptions",
        category: "copy",
        client: "Fashion Forward",
        date: "December 2023",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
        excerpt: "Compelling product descriptions for 200+ fashion items that boosted conversion rates by 35%.",
        description: "Crafted persuasive, benefit-driven product descriptions that highlight unique selling points while incorporating SEO best practices. The new copy significantly improved customer engagement and sales.",
        link: "#"
    },
    {
        id: 3,
        title: "Healthcare SEO Articles",
        category: "seo",
        client: "MediCare Solutions",
        date: "November 2023",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
        excerpt: "SEO-optimized healthcare articles ranking on page 1 for competitive keywords.",
        description: "Developed authoritative, well-researched articles on various healthcare topics. Achieved first-page rankings for 15+ competitive keywords within 3 months, driving qualified traffic to the client's website.",
        link: "#"
    },
    {
        id: 4,
        title: "SaaS Website Content Overhaul",
        category: "website",
        client: "CloudSync Pro",
        date: "October 2023",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
        excerpt: "Complete website content redesign that improved clarity and increased demo requests by 60%.",
        description: "Reimagined the entire website copy with a focus on clear value propositions and compelling calls-to-action. The result was a significant increase in user engagement and conversion rates.",
        link: "#"
    },
    {
        id: 5,
        title: "Social Media Campaign",
        category: "social",
        client: "EcoLife Brands",
        date: "September 2023",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
        excerpt: "3-month social media content campaign that grew followers by 400% across platforms.",
        description: "Created engaging, shareable content aligned with brand values and audience interests. The campaign went viral multiple times, significantly expanding brand reach and community engagement.",
        link: "#"
    },
    {
        id: 6,
        title: "Financial Services Blog",
        category: "blog",
        client: "WealthWise Advisors",
        date: "August 2023",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
        excerpt: "Educational blog content simplifying complex financial topics for everyday readers.",
        description: "Transformed complex financial concepts into accessible, engaging content. The blog became a trusted resource, attracting thousands of monthly readers and establishing client authority.",
        link: "#"
    },
    {
        id: 7,
        title: "Email Marketing Series",
        category: "copy",
        client: "GrowthHub Marketing",
        date: "July 2023",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
        excerpt: "High-converting email sequences with 45% open rates and 12% click-through rates.",
        description: "Developed compelling email campaigns that nurtured leads through the sales funnel. Strategic subject lines and persuasive copy resulted in exceptional engagement metrics.",
        link: "#"
    },
    {
        id: 8,
        title: "Travel Blog Content",
        category: "seo",
        client: "Wanderlust Adventures",
        date: "June 2023",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
        excerpt: "Destination guides and travel tips optimized for search and reader engagement.",
        description: "Created immersive travel content that ranked highly for destination-specific searches. The articles inspired thousands of travelers and generated significant affiliate revenue.",
        link: "#"
    },
    {
        id: 9,
        title: "Corporate Website Copy",
        category: "website",
        client: "Enterprise Solutions Ltd",
        date: "May 2023",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
        excerpt: "Professional website copy for B2B enterprise showcasing expertise and value.",
        description: "Developed authoritative website content that positions the client as an industry leader. The refined messaging improved credibility and attracted high-value enterprise clients.",
        link: "#"
    }
];

// Blog Posts Data
const blogPosts = [
    {
        id: 1,
        title: "The Art of Storytelling in Content Marketing",
        date: "February 10, 2024",
        category: "Content Strategy",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=400&fit=crop",
        excerpt: "Discover how compelling narratives can transform your content marketing strategy and create deeper connections with your audience.",
        link: "#"
    },
    {
        id: 2,
        title: "SEO Writing in 2024: What's Changed?",
        date: "February 5, 2024",
        category: "SEO",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=600&h=400&fit=crop",
        excerpt: "Stay ahead of the curve with the latest SEO writing techniques and algorithm updates that matter in 2024.",
        link: "#"
    },
    {
        id: 3,
        title: "Converting Readers into Customers: A Copywriting Guide",
        date: "January 28, 2024",
        category: "Copywriting",
        image: "https://images.unsplash.com/photo-1542435503-956c469947f6?w=600&h=400&fit=crop",
        excerpt: "Learn the psychological triggers and persuasive techniques that turn casual readers into paying customers.",
        link: "#"
    },
    {
        id: 4,
        title: "Building a Content Calendar That Actually Works",
        date: "January 20, 2024",
        category: "Content Strategy",
        image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&h=400&fit=crop",
        excerpt: "A practical guide to planning and organizing your content for maximum impact and consistency.",
        link: "#"
    },
    {
        id: 5,
        title: "The Power of Voice in Brand Writing",
        date: "January 12, 2024",
        category: "Branding",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
        excerpt: "How to develop a unique brand voice that resonates with your target audience and sets you apart.",
        link: "#"
    },
    {
        id: 6,
        title: "Email Marketing: Crafting Subject Lines That Get Opened",
        date: "January 5, 2024",
        category: "Email Marketing",
        image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600&h=400&fit=crop",
        excerpt: "Master the art of writing irresistible subject lines that boost open rates and engagement.",
        link: "#"
    }
];

// ===================================
// DOM Content Loaded
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initLoadingScreen();
    initNavigation();
    initThemeToggle();
    initTypingEffect();
    initScrollAnimations();
    initCounters();
    initSkillBars();
    initPortfolio();
    initTestimonials();
    initBlog();
    initContactForm();
    initBackToTop();
    initSmoothScroll();
});

// ===================================
// Loading Screen
// ===================================
function initLoadingScreen() {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const loadingScreen = document.getElementById('loadingScreen');
            loadingScreen.classList.add('hidden');
        }, 1500);
    });
}

// ===================================
// Navigation
// ===================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Active link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===================================
// Theme Toggle
// ===================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// ===================================
// Typing Effect
// ===================================
function initTypingEffect() {
    const typedTextElement = document.querySelector('.typed-text');
    const texts = [
        'Words That Convert',
        'Stories That Engage',
        'Content That Inspires',
        'Copy That Sells'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
    const reveals = document.querySelectorAll('.reveal');

    function checkReveal() {
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Check on load
}

// ===================================
// Animated Counters
// ===================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    function animateCounters() {
        if (hasAnimated) return;
        
        const counterSection = document.querySelector('.hero-stats');
        const sectionTop = counterSection.getBoundingClientRect().top;
        
        if (sectionTop < window.innerHeight - 100) {
            hasAnimated = true;
            
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Check on load
}

// ===================================
// Skill Bars Animation
// ===================================
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    let hasAnimated = false;

    function animateSkills() {
        if (hasAnimated) return;
        
        const skillsSection = document.querySelector('.about-skills');
        const sectionTop = skillsSection.getBoundingClientRect().top;
        
        if (sectionTop < window.innerHeight - 100) {
            hasAnimated = true;
            
            skillBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
        }
    }

    window.addEventListener('scroll', animateSkills);
    animateSkills(); // Check on load
}

// ===================================
// Portfolio
// ===================================
function initPortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('portfolioModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = modal.querySelector('.modal-overlay');

    // Render portfolio items
    function renderPortfolio(filter = 'all') {
        portfolioGrid.innerHTML = '';
        
        const filteredProjects = filter === 'all' 
            ? portfolioProjects 
            : portfolioProjects.filter(project => project.category === filter);

        filteredProjects.forEach((project, index) => {
            const projectCard = document.createElement('div');
            projectCard.classList.add('portfolio-item', 'reveal');
            projectCard.style.animationDelay = `${index * 0.1}s`;
            
            projectCard.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="portfolio-image">
                <div class="portfolio-info">
                    <span class="portfolio-category">${getCategoryName(project.category)}</span>
                    <h3 class="portfolio-title">${project.title}</h3>
                    <p class="portfolio-excerpt">${project.excerpt}</p>
                </div>
            `;

            projectCard.addEventListener('click', () => openModal(project));
            portfolioGrid.appendChild(projectCard);
        });

        // Trigger scroll animations for new items
        initScrollAnimations();
    }

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Fade out current items
            const currentItems = document.querySelectorAll('.portfolio-item');
            currentItems.forEach(item => item.classList.add('hidden'));
            
            // Render new items after animation
            setTimeout(() => {
                renderPortfolio(filter);
            }, 300);
        });
    });

    // Modal functionality
    function openModal(project) {
        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalCategory').textContent = getCategoryName(project.category);
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalDescription').textContent = project.description;
        document.getElementById('modalClient').textContent = project.client;
        document.getElementById('modalDate').textContent = project.date;
        document.getElementById('modalLink').href = project.link;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Helper function
    function getCategoryName(category) {
        const categories = {
            'blog': 'Blog Writing',
            'seo': 'SEO Article',
            'copy': 'Copywriting',
            'website': 'Website Content',
            'social': 'Social Media'
        };
        return categories[category] || category;
    }

    // Initial render
    renderPortfolio();
}

// ===================================
// Testimonials Slider
// ===================================
function initTestimonials() {
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const dotsContainer = document.getElementById('testimonialDots');
    const cards = track.querySelectorAll('.testimonial-card');
    
    let currentIndex = 0;
    const totalCards = cards.length;

    // Create dots
    for (let i = 0; i < totalCards; i++) {
        const dot = document.createElement('div');
        dot.classList.add('testimonial-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.testimonial-dot');

    function updateSlider() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateSlider();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalCards;
        updateSlider();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateSlider();
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Auto-scroll
    setInterval(nextSlide, 5000);
}

// ===================================
// Blog
// ===================================
function initBlog() {
    const blogGrid = document.getElementById('blogGrid');

    blogPosts.forEach((post, index) => {
        const blogCard = document.createElement('div');
        blogCard.classList.add('blog-card', 'reveal');
        blogCard.style.animationDelay = `${index * 0.1}s`;
        
        blogCard.innerHTML = `
            <img src="${post.image}" alt="${post.title}" class="blog-image">
            <div class="blog-content">
                <div class="blog-meta">
                    <span><i class="fas fa-calendar"></i> ${post.date}</span>
                    <span><i class="fas fa-folder"></i> ${post.category}</span>
                </div>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <a href="${post.link}" class="blog-link">
                    Read More
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        
        blogGrid.appendChild(blogCard);
    });

    // Trigger scroll animations
    initScrollAnimations();
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate form
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        let isValid = true;

        // Clear previous errors
        document.querySelectorAll('.form-error').forEach(error => error.textContent = '');

        // Validate name
        if (name === '') {
            document.getElementById('nameError').textContent = 'Please enter your name';
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email';
            isValid = false;
        }

        // Validate subject
        if (subject === '') {
            document.getElementById('subjectError').textContent = 'Please enter a subject';
            isValid = false;
        }

        // Validate message
        if (message === '') {
            document.getElementById('messageError').textContent = 'Please enter your message';
            isValid = false;
        }

        if (isValid) {
            // Show success message
            successMessage.classList.add('show');
            
            // Reset form
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
        }
    });
}

// ===================================
// Back to Top Button
// ===================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Smooth Scroll
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for links that just have #
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}