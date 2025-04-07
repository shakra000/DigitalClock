document.addEventListener('DOMContentLoaded', () => {
    // Initialize canvas background
    initCanvas();
    
    // Create floating particles
    createParticles();
    
    // Initialize clock
    updateClock();
    setInterval(updateClock, 1000);
    
    // Add mouse move effect
    document.body.addEventListener('mousemove', handleMouseMove);
    
    // Add color cycle animation
    startColorCycle();
});

// Canvas background animation
function initCanvas() {
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars = [];
    const starCount = 200;
    
    // Create stars
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            vx: Math.random() * 0.5 - 0.25,
            vy: Math.random() * 0.5 - 0.25,
            hue: Math.random() * 60 + 180
        });
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw stars
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${star.hue}, 100%, 70%, ${Math.random() * 0.5 + 0.5})`;
            ctx.fill();
            
            // Move stars
            star.x += star.vx;
            star.y += star.vy;
            
            // Wrap around screen
            if (star.x < 0) star.x = canvas.width;
            if (star.x > canvas.width) star.x = 0;
            if (star.y < 0) star.y = canvas.height;
            if (star.y > canvas.height) star.y = 0;
            
            // Twinkle effect
            if (Math.random() < 0.01) {
                star.radius = Math.random() * 2 + 0.5;
            }
        });
        
        // Draw nebula effect
        drawNebula(ctx, canvas.width, canvas.height);
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function drawNebula(ctx, width, height) {
    // Create gradient for nebula effect
    const gradient = ctx.createRadialGradient(
        width * 0.3, height * 0.3, 0,
        width * 0.3, height * 0.3, width * 0.8
    );
    
    const hue = (Date.now() / 10000) % 360;
    
    gradient.addColorStop(0, `hsla(${hue}, 80%, 50%, 0.05)`);
    gradient.addColorStop(0.5, `hsla(${(hue + 120) % 360}, 80%, 50%, 0.03)`);
    gradient.addColorStop(1, `hsla(${(hue + 240) % 360}, 80%, 50%, 0)`);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
}

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 5 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 10;
        const duration = Math.random() * 20 + 10;
        const color = `hsl(${Math.random() * 60 + 180}, 100%, 70%)`;
        const shape = Math.random() > 0.5 ? 'circle' : 'square';
        
        // Apply styles
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            position: absolute;
            top: ${posY}%;
            left: ${posX}%;
            border-radius: ${shape === 'circle' ? '50%' : '3px'};
            filter: blur(${Math.random() * 2 + 0.5}px);
            opacity: ${Math.random() * 0.5 + 0.1};
            animation: float ${duration}s ease-in-out ${delay}s infinite;
        `;
        
        // Store speed values for mouse interaction
        particle.setAttribute('data-speed-x', Math.random() * 3 - 1.5);
        particle.setAttribute('data-speed-y', Math.random() * 3 - 1.5);
        
        particlesContainer.appendChild(particle);
    }
}

function updateClock() {
    const now = new Date();
    
    // Time components
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    // Date components
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString(undefined, options);
    
    // Timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const timezoneOffset = -now.getTimezoneOffset() / 60;
    const timezoneString = `${timezone} (UTC${timezoneOffset >= 0 ? '+' : ''}${timezoneOffset})`;
    
    // Update DOM
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    document.getElementById('date').textContent = dateString;
    document.getElementById('timezone').textContent = timezoneString;
    
    // Add animation class to seconds for a "tick" effect
    const secondsElement = document.getElementById('seconds');
    secondsElement.classList.add('tick');
    setTimeout(() => secondsElement.classList.remove('tick'), 300);
    
    // Pulsate the clock container on minute change
    if (seconds === '00') {
        const clockContainer = document.querySelector('.clock-container');
        clockContainer.classList.add('minute-pulse');
        setTimeout(() => clockContainer.classList.remove('minute-pulse'), 1000);
    }
}

function handleMouseMove(e) {
    const clock = document.querySelector('.clock-container');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    clock.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    
    // Add parallax effect to particles
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
        const speedX = particle.getAttribute('data-speed-x');
        const speedY = particle.getAttribute('data-speed-y');
        particle.style.transform = `translate(${xAxis * speedX}px, ${yAxis * speedY}px)`;
    });
    
    // Dynamic light position
    const light1 = document.querySelector('.light-1');
    const light2 = document.querySelector('.light-2');
    const light3 = document.querySelector('.light-3');
    
    light1.style.left = `${10 + (e.clientX / window.innerWidth) * 5}%`;
    light1.style.top = `${20 + (e.clientY / window.innerHeight) * 5}%`;
    
    light2.style.right = `${10 + (e.clientX / window.innerWidth) * 5}%`;
    light2.style.bottom = `${15 + (e.clientY / window.innerHeight) * 5}%`;
    
    light3.style.left = `${50 + (e.clientX / window.innerWidth) * 10}%`;
    light3.style.top = `${50 + (e.clientY / window.innerHeight) * 10}%`;
}

function startColorCycle() {
    const root = document.documentElement;
    let hue = 180;
    
    setInterval(() => {
        hue = (hue + 0.5) % 360;
        root.style.setProperty('--primary-color', `hsl(${hue}, 100%, 50%)`);
        root.style.setProperty('--accent-color', `hsl(${(hue + 120) % 360}, 100%, 50%)`);
        root.style.setProperty('--secondary-color', `hsl(${(hue + 240) % 360}, 100%, 50%)`);
    }, 50);
}