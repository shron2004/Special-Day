/* ==========================================================
   Project Aurora
   Version : 2.2.0
   File    : main.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("✨ Aurora Started");

    // Initialize Background Effects
    if (typeof createStars === "function") createStars();
    if (typeof startShootingStars === "function") startShootingStars();
    if (typeof createFireflies === "function") createFireflies();
    if (typeof createDust === "function") createDust();

    /**
     * Configuration map for chapter transitions to keep code DRY.
     */
    const transitions = [
        {
            btn: ".primary-button",
            target: "#intro",
            addShowClass: false,
            delay: 1200,
            callback: () => { if (typeof revealLetter === "function") revealLetter(); }
        },
        {
            btn: ".continue-button",
            target: "#childhood",
            addShowClass: true,
            delay: 500,
            callback: () => {
                if (typeof createMemoryDust === "function") createMemoryDust();
                if (typeof revealStory === "function") revealStory();
            }
        },
        {
            btn: ".chapter-two-button",
            target: "#chapter-three",
            addShowClass: true,
            delay: 500,
            callback: () => { if (typeof revealChapterThree === "function") revealChapterThree(); }
        },
        {
            btn: ".chapter-three-button",
            target: "#chapter-four",
            addShowClass: true,
            delay: 0,
            callback: () => { if (typeof revealChapterFour === "function") revealChapterFour(); }
        },
        {
            btn: ".chapter-four-button",
            target: "#chapter-five",
            addShowClass: true,
            delay: 600,
            callback: () => { if (typeof revealChapterFive === "function") revealChapterFive(); }
        },
        {
            btn: ".chapter-five-button",
            target: "#chapter-six",
            addShowClass: true,
            delay: 0,
            callback: () => { if (typeof revealChapterSix === "function") revealChapterSix(); }
        },
        {
            btn: ".chapter-six-button",
            target: "#chapter-seven",
            addShowClass: true,
            delay: 600,
            callback: () => { if (typeof revealChapterSeven === "function") revealChapterSeven(); }
        }
    ];

    // Bind all transition events dynamically
    transitions.forEach(({ btn, target, addShowClass, delay, callback }) => {
        const buttonEl = document.querySelector(btn);
        const targetEl = document.querySelector(target);

        // Guard clause to ensure both elements exist on the page
        if (buttonEl && targetEl) {
            buttonEl.addEventListener("click", () => {
                
                if (addShowClass) {
                    targetEl.classList.add("show");
                }

                targetEl.scrollIntoView({
                    behavior: "smooth"
                });

                if (delay > 0) {
                    setTimeout(callback, delay);
                } else {
                    callback();
                }
            });
        }
    });

});