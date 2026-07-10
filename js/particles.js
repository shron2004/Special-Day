/* ==========================================================
   Project Aurora
   Version : 2.1.1
   File    : particles.js
   Purpose : Night Sky Engine
========================================================== */

const SKY_CONFIG = {

    starCount: 250,

    minDuration: 2,

    maxDuration: 7

};

const STAR_COLORS = [
    "#ffffff",
    "#fff8e7",
    "#ffe9a8",
    "#fdf5d3"
];

function createStars() {

    const sky = document.querySelector(".background-stars");

    if (!sky) return;

    sky.innerHTML = "";

    for (let i = 0; i < SKY_CONFIG.starCount; i++) {

        const star = document.createElement("div");

        star.className = "star";

        // Star Size
        const random = Math.random();

        let size;

        if (random > 0.98) {

            size = 5;

        } else if (random > 0.92) {

            size = 3.5;

        } else {

            size = Math.random() * 2 + 1;

        }

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        // Position
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        // Brightness
        star.style.opacity = (Math.random() * 0.7 + 0.3).toFixed(2);

        // Color
        star.style.background =
            STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];

        // Animation
        star.style.animationDuration =
            `${Math.random() *
            (SKY_CONFIG.maxDuration - SKY_CONFIG.minDuration) +
            SKY_CONFIG.minDuration}s`;

        star.style.animationDelay =
            `${Math.random() * 5}s`;

        sky.appendChild(star);

    }

}
/* ==========================================================
   SHOOTING STAR ENGINE
========================================================== */

function createShootingStar() {

    const sky = document.querySelector(".background-stars");

    if (!sky) return;

    const shootingStar = document.createElement("div");

    shootingStar.className = "shooting-star";

    // Random starting position
    shootingStar.style.left = `${Math.random() * 60}%`;
    shootingStar.style.top = `${Math.random() * 25}%`;

    sky.appendChild(shootingStar);

    setTimeout(() => {

        shootingStar.remove();

    }, 2500);

}

function startShootingStars() {

    createShootingStar();

    const nextTime = Math.random() * 8000 + 10000;

    setTimeout(startShootingStars, nextTime);

}
/* ==========================================================
   FIREFLY ENGINE
========================================================== */

function createFireflies() {

    const container = document.querySelector(".background-fireflies");

    if (!container) return;

    const COUNT = 18;

    for (let i = 0; i < COUNT; i++) {

        const firefly = document.createElement("div");

        firefly.className = "firefly";

        firefly.style.left = `${Math.random() * 100}%`;

        firefly.style.top = `${65 + Math.random() * 30}%`;

        firefly.style.animationDelay =
            `${Math.random() * 8}s`;

        firefly.style.animationDuration =
            `${6 + Math.random() * 6}s`;

        firefly.style.opacity =
            Math.random() * .5 + .5;

        container.appendChild(firefly);

    }

}
/* ==========================================================
   GOLDEN DUST ENGINE
========================================================== */

function createDust() {

    const container = document.querySelector(".background-dust");

    if (!container) return;

    const COUNT = 70;

    for (let i = 0; i < COUNT; i++) {

        const dust = document.createElement("div");

        dust.className = "dust";

        const size = Math.random() * 3 + 1;

        dust.style.width = `${size}px`;
        dust.style.height = `${size}px`;

        dust.style.left = `${Math.random() * 100}%`;
        dust.style.top = `${Math.random() * 100}%`;

        dust.style.animationDelay = `${Math.random() * 12}s`;

        dust.style.animationDuration = `${20 + Math.random() * 20}s`;

        dust.style.opacity = (Math.random() * 0.4 + 0.15).toFixed(2);

        container.appendChild(dust);

    }

}