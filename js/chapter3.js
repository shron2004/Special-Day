/* ==========================================================
   CHAPTER III ENGINE
========================================================== */

function revealChapterThree() {

    const moon = document.querySelector(".background-moon");

    const items = [

        document.querySelector("#chapter-three .gold-line"),
        document.querySelector("#chapter-three .chapter-title"),
        document.querySelector("#chapter-three .chapter-subtitle"),
        document.querySelector("#chapter-three .chapter-three-photo"),

        ...document.querySelectorAll("#chapter-three .chapter-line"),

        document.querySelector("#chapter-three .chapter-three-button")

    ];

    items.forEach((item, index) => {

        if (!item) return;

        setTimeout(() => {

            item.classList.add("reveal-ch3");

            if (moon) {

                moon.classList.remove("pulse");
                void moon.offsetWidth;
                moon.classList.add("pulse");

            }

        }, index * 1200);

    });

}