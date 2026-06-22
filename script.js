// ─── SLIDE NAVIGATION ───
function nextSlide(slideNumber) {
    const currentActive = document.querySelector('.slide.active');
    const targetSlide = document.getElementById(`slide-${slideNumber}`);
    
    if (currentActive && targetSlide) {
        // Add exit transition class
        currentActive.classList.add('exit');
        
        // Wait for slide-out animation to complete
        setTimeout(() => {
            currentActive.classList.remove('active', 'exit');
            targetSlide.classList.add('active');
            
            // Trigger specific canvas particle effects depending on slide
            if (slideNumber === 4) {
                triggerConfettiExplosion();
            } else {
                setAmbientMode(true);
            }
        }, 400);
    }
}

// ─── YES/NO INTERACTIVE GAME LOGIC ───
let yesScale = 1;
let noScale = 1;
let clickCount = 0;

const noTexts = [
    "No 😤",
    "Are you sure? 🥺",
    "Think again! 🌸",
    "Please? 👉👈",
    "No way! 💔",
    "But chocolates! 🍫",
    "Sisterly duty! 💖",
    "Just click Yes! 😂",
    "Error 404: No not allowed 🚫",
    "Okay, this is getting ridiculous! 🐈",
    "Give up and forgive me! 🥰"
];

function clickNo() {
    clickCount++;
    const yesBtn = document.getElementById('btn-yes');
    const noBtn = document.getElementById('btn-no');
    const textPrompt = document.getElementById('game-helper-text');
    const catImage = document.querySelector('#slide-3 .cat-img');
    
    // 1. Scale Yes Button Up
    yesScale += 0.35;
    yesBtn.style.transform = `scale(${yesScale})`;
    // Adjust font size slightly if necessary to fit
    yesBtn.style.fontSize = `${Math.min(1.05 + clickCount * 0.08, 2.5)}rem`;
    yesBtn.style.padding = `${Math.min(16 + clickCount * 4, 30)}px ${Math.min(24 + clickCount * 6, 50)}px`;
    
    // 2. Scale No Button Down
    noScale = Math.max(0.4, noScale - 0.08);
    noBtn.style.transform = `scale(${noScale})`;
    
    // 3. Move No Button Playfully (random shift)
    const maxX = 80; // pixels range
    const maxY = 40;
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    noBtn.style.translate = `${randomX}px ${randomY}px`;

    // 4. Cycle No Button Text
    const textIndex = clickCount % noTexts.length;
    noBtn.textContent = noTexts[textIndex];
    
    // 5. Update game helper text dynamically
    if (clickCount >= 3) {
        textPrompt.textContent = "Okay, I see what you're doing... Click the big blue button! 🧐";
        textPrompt.style.color = "#0072ff";
        textPrompt.style.fontWeight = "bold";
    }
    if (clickCount >= 6) {
        textPrompt.textContent = "The 'Yes' button is taking over! There is no escape! 😂";
        textPrompt.style.color = "#ff758c";
    }
}

function acceptApology() {
    // Transition to the success slide
    nextSlide(4);
}

function restartGame() {
    // Reset state variables
    yesScale = 1;
    noScale = 1;
    clickCount = 0;
    
    // Reset Yes Button styles
    const yesBtn = document.getElementById('btn-yes');
    yesBtn.style.transform = 'scale(1)';
    yesBtn.style.fontSize = '1.05rem';
    yesBtn.style.padding = '16px 24px';
    
    // Reset No Button styles & text
    const noBtn = document.getElementById('btn-no');
    noBtn.style.transform = 'scale(1)';
    noBtn.style.translate = '0px 0px';
    noBtn.textContent = "No 😤";
    
    // Reset helper text
    const textPrompt = document.getElementById('game-helper-text');
    textPrompt.textContent = "Hint: There is only one correct answer! 😉";
    textPrompt.style.color = "var(--text-muted)";
    textPrompt.style.fontWeight = "normal";
    
    // Reset Envelope & Letter states
    const envelope = document.getElementById('envelope');
    if (envelope) {
        envelope.classList.remove('open');
    }
    const slide5 = document.getElementById('slide-5');
    if (slide5) {
        slide5.classList.remove('open-letter');
    }
    const openBtn = document.getElementById('btn-open-envelope');
    if (openBtn) {
        openBtn.classList.remove('hide');
    }
    const restartBtn = document.getElementById('btn-restart');
    if (restartBtn) {
        restartBtn.classList.add('hide');
    }
    
    // Transition to first slide
    nextSlide(1);
}

function openLetter() {
    const envelope = document.getElementById('envelope');
    const slide5 = document.getElementById('slide-5');
    const openBtn = document.getElementById('btn-open-envelope');
    const restartBtn = document.getElementById('btn-restart');
    
    if (envelope) {
        envelope.classList.add('open');
    }
    if (slide5) {
        slide5.classList.add('open-letter');
    }
    if (openBtn) {
        openBtn.classList.add('hide');
    }
    if (restartBtn) {
        restartBtn.classList.remove('hide');
    }
    
    // Explode a few cute hearts on open!
    for (let i = 0; i < 20; i++) {
        if (typeof Particle !== 'undefined' && canvas) {
            particles.push(new Particle(canvas.width / 2, canvas.height / 2 + 50, 'heart'));
        }
    }
}


// ─── CANVAS PARTICLE & CONFETTI ENGINE ───
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let isAmbient = true;

// Set canvas dimensions
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Particle Class
class Particle {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type; // 'heart', 'star', 'confetti'
        this.size = Math.random() * 12 + 6;
        
        if (type === 'confetti') {
            this.color = `hsl(${Math.random() * 360}, 90%, 65%)`;
            this.vx = (Math.random() - 0.5) * 15;
            this.vy = -Math.random() * 15 - 10;
            this.gravity = 0.35;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 10;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.005;
        } else {
            // Ambient hearts (pink) & stars (ocean blue)
            this.color = type === 'heart' ? 'rgba(255, 117, 140, 0.55)' : 'rgba(0, 198, 255, 0.55)';
            this.vx = (Math.random() - 0.5) * 1.5;
            this.vy = -Math.random() * 1.5 - 0.5;
            this.alpha = Math.random() * 0.5 + 0.2;
        }
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.type === 'confetti') {
            this.vy += this.gravity; // Gravity pull
            this.rotation += this.rotationSpeed;
            this.alpha -= this.decay;
        } else {
            // Ambient particles sway side to side
            this.vx += Math.sin(Date.now() * 0.001 + this.size) * 0.02;
            // Ambient particles wrap around edges
            if (this.y < -20) {
                this.y = canvas.height + 20;
                this.x = Math.random() * canvas.width;
            }
        }
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.type === 'confetti' ? this.alpha : this.alpha;
        ctx.translate(this.x, this.y);
        
        if (this.type === 'confetti') {
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillStyle = this.color;
            // Draw colorful rectangle confetti
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 2);
        } else if (this.type === 'heart') {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            const d = this.size;
            // Draw a cute heart shape
            ctx.moveTo(0, d / 4);
            ctx.quadraticCurveTo(-d / 2, -d / 2, -d, d / 4);
            ctx.quadraticCurveTo(-d, d, 0, d * 1.5);
            ctx.quadraticCurveTo(d, d, d, d / 4);
            ctx.quadraticCurveTo(d / 2, -d / 2, 0, d / 4);
            ctx.closePath();
            ctx.fill();
        } else {
            // Star
            ctx.fillStyle = this.color;
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                ctx.lineTo(Math.cos(((18 + 72 * i) * Math.PI) / 180) * this.size,
                           Math.sin(((18 + 72 * i) * Math.PI) / 180) * this.size);
                ctx.lineTo(Math.cos(((54 + 72 * i) * Math.PI) / 180) * (this.size / 2),
                           Math.sin(((54 + 72 * i) * Math.PI) / 180) * (this.size / 2));
            }
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }
}

// Populate ambient background particles
function initAmbient() {
    particles = [];
    const count = 40;
    for (let i = 0; i < count; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const type = Math.random() > 0.5 ? 'heart' : 'star';
        particles.push(new Particle(x, y, type));
    }
}

function setAmbientMode(val) {
    isAmbient = val;
    if (isAmbient && particles.length < 30) {
        initAmbient();
    }
}

function triggerConfettiExplosion() {
    isAmbient = false;
    particles = []; // Clear existing
    
    const confettiCount = 180;
    
    // Launch from bottom corners and bottom center
    for (let i = 0; i < confettiCount; i++) {
        let launchX = canvas.width / 2;
        if (i % 3 === 0) launchX = 50; // left side
        if (i % 3 === 1) launchX = canvas.width - 50; // right side
        
        particles.push(new Particle(launchX, canvas.height - 20, 'confetti'));
    }
    
    // Add some happy hearts to drift around too
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height - 200, 'heart'));
    }
}

// Particle Loop
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        
        // Remove dead confetti
        if (p.type === 'confetti' && p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }
    
    // If all confetti is gone, revert to ambient heart drifting
    if (!isAmbient && particles.length === 0) {
        setAmbientMode(true);
    }
    
    requestAnimationFrame(animateParticles);
}

// Initialize
initAmbient();
animateParticles();

// Add interactive click ripples on all buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('div');
        ripple.classList.add('btn-ripple');
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        const existingRipple = this.querySelector('.btn-ripple');
        if (existingRipple) {
            existingRipple.remove();
        }
        
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});
