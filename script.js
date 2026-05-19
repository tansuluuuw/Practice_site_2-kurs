document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const header = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenu.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // --- Live Airport Board Clock ---
    const boardTimeEl = document.getElementById('board-live-time');
    if (boardTimeEl) {
        const updateBoardTime = () => {
            const now = new Date();
            const hrs = String(now.getHours()).padStart(2, '0');
            const mins = String(now.getMinutes()).padStart(2, '0');
            const secs = String(now.getSeconds()).padStart(2, '0');
            boardTimeEl.textContent = `${hrs}:${mins}:${secs}`;
        };
        // Update immediately and then every second
        updateBoardTime();
        setInterval(updateBoardTime, 1000);
    }

    // --- High-Performance Scroll Reveal Animations ---
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // --- Animated Skill Progress Bars (Runways) ---
    const skillBars = document.querySelectorAll('.bar');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-width') || '0%';
                bar.style.width = targetWidth;
                skillObserver.unobserve(bar);
            }
        });
    }, {
        threshold: 0.1
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // --- Dynamic Paper Plane Cursor (Rotating Towards Movement) ---
    const cursor = document.querySelector('.cursor-follower');
    let lastX = 0;
    let lastY = 0;

    if (cursor && window.innerWidth > 992) {
        document.addEventListener('mousemove', (e) => {
            const deltaX = e.clientX - lastX;
            const deltaY = e.clientY - lastY;
            
            // Calculate movement angle in degrees
            let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
            
            // If mouse is standing still, maintain current angle
            if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) {
                cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
            } else {
                // Adjust by 45 degrees since font-awesome paper plane points northeast by default
                cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px) rotate(${angle + 45}deg)`;
            }
            
            lastX = e.clientX;
            lastY = e.clientY;
        });
    } else if (cursor) {
        // Hiding cursor follower completely on mobile screens
        cursor.style.display = 'none';
    }

    // --- Active Link Highlighting on Scroll ---
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 220)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // --- Interactive Timeline/Diary Filtering ---
    window.filterTimeline = (weekClass) => {
        const timelineItems = document.querySelectorAll('.timeline-item');
        const filterBtns = document.querySelectorAll('.filter-btn');

        // 1. Update filter button active states
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('onclick').includes(weekClass)) {
                btn.classList.add('active');
            }
        });

        // 2. Hide or show corresponding timeline nodes with animations
        timelineItems.forEach(item => {
            if (weekClass === 'all') {
                item.classList.remove('hidden');
            } else {
                if (item.classList.contains(weekClass)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        });

        // 3. Smoothly scroll into the diary section
        const diarySection = document.getElementById('diary');
        if (diarySection) {
            window.scrollTo({
                top: diarySection.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    };

    // --- Form Submission Handler ---
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('form-name').value;
        const email = document.getElementById('form-email').value;
        
        alert(`Билет кабыл алынды! Урматтуу ${name}, билдирүүңүз жөнөтүлдү. Биз сиздин сурооңузга жазылган электрондук почтаңыз (${email}) аркылуу байланышка чыгабыз!`);
        form.reset();
    });
});
