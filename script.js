
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

let mouse = {
    x: null,
    y: null
};

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createParticles();
}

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

window.addEventListener("mousemove", function(event) {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener("mouseout", function(event) {
    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function(p) {

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > canvas.width) {
            p.speedX *= -1;
        }

        if (p.y < 0 || p.y > canvas.height) {
            p.speedY *= -1;
        }

        if (mouse.x !== null) {
            let dx = mouse.x - p.x;
            let dy = mouse.y - p.y;

            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                p.x -= dx * 0.005;
                p.y -= dy * 0.005;
            }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = "#00c8ff";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#00c8ff";

        ctx.fill();
    });

    requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animate();
// 3D GLOWING ORB

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
);

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});

function resizeOrb() {
    const container = document.getElementById("three-container");

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

resizeOrb();

window.addEventListener("resize", resizeOrb);

document.getElementById("three-container").appendChild(renderer.domElement);

const geometry = new THREE.SphereGeometry(1.5, 64, 64);

const material = new THREE.MeshStandardMaterial({
    color: 0x008cff,
    metalness: 0.7,
    roughness: 0.2,
    wireframe: true
});

const orb = new THREE.Mesh(geometry, material);
scene.add(orb);
const ringGeometry = new THREE.TorusGeometry(2, 0.035, 16, 100);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x00c8ff
});

const ring = new THREE.Mesh(ringGeometry, ringMaterial);

ring.rotation.x = 1.2;
ring.rotation.y = 0.4;

scene.add(ring);

const light = new THREE.PointLight(0x00c8ff, 3);
light.position.set(3, 3, 5);
scene.add(light);

camera.position.z = 5;

function animateOrb() {
    requestAnimationFrame(animateOrb);

    orb.rotation.x += 0.003;
    orb.rotation.y += 0.005;
	ring.rotation.z += 0.003;

    renderer.render(scene, camera);
}

animateOrb();
// SCROLL PROGRESS BAR

window.addEventListener("scroll", function() {
    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / pageHeight) * 100;

    document.getElementById("scroll-progress").style.width =
        progress + "%";
});
// CURSOR GLOW

const cursorGlow = document.getElementById("cursor-glow");

window.addEventListener("mousemove", function(event) {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
});
