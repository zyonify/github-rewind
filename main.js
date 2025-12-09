import * as THREE from 'three';
import { gsap } from 'gsap';

// Configuration
const GITHUB_STATS = {
    commits: 1247,
    repos: 23,
    streak: 42,
    languages: [
        { name: 'JavaScript', percentage: 45, color: '#f1e05a' },
        { name: 'TypeScript', percentage: 30, color: '#3178c6' },
        { name: 'Python', percentage: 15, color: '#3572A5' },
        { name: 'HTML/CSS', percentage: 10, color: '#e34c26' }
    ]
};

// Three.js Scene Setup
let scene, camera, renderer, particles;

function initThree() {
    const canvas = document.getElementById('bg-canvas');
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.015,
        color: '#8b5cf6',
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Animate particles
    gsap.to(particles.rotation, {
        y: Math.PI * 2,
        duration: 60,
        repeat: -1,
        ease: 'none'
    });

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    particles.rotation.x += 0.0005;
    particles.rotation.y += 0.0005;

    renderer.render(scene, camera);
}

// Resize handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Section Navigation
let currentSection = 0;
const sections = document.querySelectorAll('.section');

function showSection(index) {
    sections.forEach((section, i) => {
        section.classList.remove('active');
        if (i === index) {
            section.classList.add('active');
            animateSection(section);
        }
    });

    updateNavDots(index);
    currentSection = index;
}

function animateSection(section) {
    const sectionId = section.id;

    if (sectionId === 'stats-commits') {
        animateNumber(section.querySelector('.stat-number'), GITHUB_STATS.commits);
    } else if (sectionId === 'stats-repos') {
        animateNumber(section.querySelector('.stat-number'), GITHUB_STATS.repos);
    } else if (sectionId === 'stats-streak') {
        animateNumber(section.querySelector('.stat-number'), GITHUB_STATS.streak);
    } else if (sectionId === 'stats-languages') {
        populateLanguages();
    } else if (sectionId === 'countdown') {
        startCountdown();
    }
}

function animateNumber(element, targetValue) {
    gsap.to(element, {
        textContent: targetValue,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        onUpdate: function() {
            element.textContent = Math.ceil(element.textContent);
        }
    });
}

function populateLanguages() {
    const languagesList = document.getElementById('languages-list');
    languagesList.innerHTML = '';

    GITHUB_STATS.languages.forEach((lang, index) => {
        const item = document.createElement('div');
        item.className = 'language-item';
        item.innerHTML = `
            <div class="language-name">${lang.name}</div>
            <div class="language-bar">
                <div class="language-bar-fill" style="width: 0%; background: ${lang.color}"></div>
            </div>
            <div class="language-percentage">${lang.percentage}%</div>
        `;
        languagesList.appendChild(item);

        setTimeout(() => {
            const fill = item.querySelector('.language-bar-fill');
            gsap.to(fill, {
                width: `${lang.percentage}%`,
                duration: 1.5,
                delay: index * 0.2,
                ease: 'power2.out'
            });
        }, 100);
    });
}

// Countdown Timer
let countdownInterval;

function startCountdown() {
    if (countdownInterval) clearInterval(countdownInterval);

    const targetDate = new Date('2025-01-01T00:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

// Navigation Dots
function createNavDots() {
    const navDots = document.getElementById('nav-dots');
    sections.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'nav-dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showSection(index));
        navDots.appendChild(dot);
    });
}

function updateNavDots(activeIndex) {
    const dots = document.querySelectorAll('.nav-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === activeIndex);
    });
}

// Scroll/Wheel Navigation
let isScrolling = false;

window.addEventListener('wheel', (e) => {
    if (isScrolling) return;

    isScrolling = true;
    setTimeout(() => isScrolling = false, 1000);

    if (e.deltaY > 0 && currentSection < sections.length - 1) {
        showSection(currentSection + 1);
    } else if (e.deltaY < 0 && currentSection > 0) {
        showSection(currentSection - 1);
    }
});

// Keyboard Navigation
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && currentSection < sections.length - 1) {
        showSection(currentSection + 1);
    } else if (e.key === 'ArrowUp' && currentSection > 0) {
        showSection(currentSection - 1);
    }
});

// Button Events
document.getElementById('start-btn').addEventListener('click', () => {
    showSection(1);
});

document.getElementById('restart-btn').addEventListener('click', () => {
    showSection(0);
});

// Initialize
initThree();
createNavDots();
showSection(0);
