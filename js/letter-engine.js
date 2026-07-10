/* ==========================================================
   Project Aurora
   File : letter-engine.js
   Purpose : Cinematic Letter Engine
========================================================== */

function revealLetter() {

    /* ======================================================
       Opening Sequence
    ====================================================== */

    const opening = document.querySelector(".opening-sequence");

    if (opening) {

        opening.classList.add("show");

    }

    /* ======================================================
       Letter Elements
    ====================================================== */

    const items = [

        document.querySelector(".letter-date"),

        document.querySelector(".letter-heading"),

        ...document.querySelectorAll(".letter-paragraph"),

        document.querySelector(".letter-footer"),

        document.querySelector(".continue-button")

    ];

    const moon = document.querySelector(".background-moon");

    /* ======================================================
       Cinematic Timeline
    ====================================================== */

    const delays = [

        500,
        1500,

        3000,
        4500,
        6000,
        7600,
        9200,
        10800,
        12400,
        14100,
        15800,
        17600,
        19400,
        21300,
        23200,
        25200,
        27200,
        29300,
        31500,
        33700,
        36000,
        38300,
        40700

    ];

    /* ======================================================
       Reveal Letter
    ====================================================== */

    items.forEach((item, index) => {

        if (!item) return;

        setTimeout(() => {

            item.classList.add("reveal");

            if (moon) {

                moon.classList.remove("pulse");

                void moon.offsetWidth;

                moon.classList.add("pulse");

            }

        }, (delays[index] || (index * 1200)) + 2500);

    });

}