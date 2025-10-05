// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
let isDarkMode = true;

// Check for saved theme preference
if (localStorage.getItem('nexus-theme') === 'light') {
    body.classList.add('light-mode');
    isDarkMode = false;
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    body.classList.toggle('light-mode');
    
    if (isDarkMode) {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('nexus-theme', 'dark');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('nexus-theme', 'light');
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('#nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 90,
                behavior: 'smooth'
            });
        }
    });
});

// Update active navigation link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 150)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// Tournament filter buttons
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        // In a real implementation, this would filter tournaments
    });
});

// Star rating functionality
const stars = document.querySelectorAll('.stars i');
stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        // Remove active class from all stars
        stars.forEach(s => s.classList.remove('active'));
        
        // Add active class to clicked star and all previous stars
        for (let i = 0; i <= index; i++) {
            stars[i].classList.add('active');
        }
    });
    
    star.addEventListener('mouseover', () => {
        // Remove active class from all stars
        stars.forEach(s => s.classList.remove('active'));
        
        // Add active class to current star and all previous stars
        for (let i = 0; i <= index; i++) {
            stars[i].classList.add('active');
        }
    });
    
    star.addEventListener('mouseout', () => {
        // Restore active class based on current rating
        const activeStars = document.querySelectorAll('.stars i.active');
        if (activeStars.length > 0) {
            const lastActiveIndex = Array.from(stars).indexOf(activeStars[activeStars.length - 1]);
            for (let i = 0; i <= lastActiveIndex; i++) {
                stars[i].classList.add('active');
            }
        } else {
            stars.forEach(s => s.classList.remove('active'));
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.padding = '15px 0';
        header.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.4)';
    } else {
        header.style.padding = '20px 0';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.4)';
    }
});

// Tab functionality for profile page
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content > div');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding content
        const index = Array.from(tabBtns).indexOf(btn);
        tabContents.forEach((content, i) => {
            if (i === index) {
                content.style.display = 'block';
            } else {
                content.style.display = 'none';
            }
        });
    });
});

// Initialize first tab as active
if (tabContents.length > 0) {
    tabContents[0].style.display = 'block';
}