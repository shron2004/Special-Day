/* ==========================================================
   MEMORY DUST
========================================================== */

function createMemoryDust() {

    const photo = document.querySelector(".memory-photo");

    if (!photo) return;

    for (let i = 0; i < 20; i++) {

        const dust = document.createElement("span");

        dust.className = "memory-dust";

        dust.style.left = `${Math.random() * 100}%`;

        dust.style.top = `${Math.random() * 100}%`;

        dust.style.animationDelay = `${Math.random() * 5}s`;

        photo.appendChild(dust);

    }

}
/* ==========================================================
   MEMORY ENGINE
========================================================== */

/* ==========================================================
   CHAPTER II ENGINE
========================================================== */

function revealStory() {

    const items = [

        document.querySelector("#childhood .gold-line"),
        document.querySelector("#childhood .chapter-title"),
        document.querySelector("#childhood .chapter-subtitle"),

        ...document.querySelectorAll("#childhood .story-line"),

        document.querySelector(".chapter-two-button")

    ];

    items.forEach((item, index) => {

        if (!item) return;

        setTimeout(() => {

            item.classList.add("reveal-memory");

        }, index * 900);

    });

}