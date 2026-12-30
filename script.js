
// Get the canvas
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

// Store all particles
let particles = [];

// Track mouse position
let mouse = {
    x: null,
    y: null
};

// Set canvas dimensions
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createParticles();
}

// Create 100 particles
function createParticles() {
    particles = [];

    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5
        });
    }
}

// Detect mouse movement
window.addEventListener("mousemove", function(event) {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

// Reset mouse when it leaves
window.addEventListener("mouseout", function(event) {
    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

// Animate particles
function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function(p) {

        p.x += p.speedX;
        p.y += p.speedY;

        // Bounce off screen edges
        if (p.x < 0 || p.x > canvas.width) {
            p.speedX *= -1;
        }

        if (p.y < 0 || p.y > canvas.height) {
            p.speedY *= -1;
        }

        // Mouse interaction
        if (mouse.x !== null) {

            let dx = mouse.x - p.x;
            let dy = mouse.y - p.y;

            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                p.x -= dx * 0.005;
                p.y -= dy * 0.005;
            }
        }

        // Draw glowing blue particles
        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#00c8ff";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#00c8ff";

        ctx.fill();

    });

    requestAnimationFrame(animate);
}

// Start everything
window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animate();
