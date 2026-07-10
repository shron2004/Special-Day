/* ==========================================================
   PROJECT AURORA
   CHAPTER VII ENGINE
========================================================== */
const birthdayMusic = document.getElementById("birthdayMusic");
const chapterSeven=document.querySelector("#chapter-seven");

const title=document.querySelector(".birthday-title");
const name=document.querySelector(".birthday-name");

const wishes=document.querySelectorAll(".wish-line");

const photos=document.querySelectorAll(".memory-photo");

const ending=document.querySelector(".final-ending");

/* ==========================================================
   REVEAL CHAPTER
========================================================== */

function revealChapterSeven(){
    if (birthdayMusic) {

    birthdayMusic.volume = 0.25;

    birthdayMusic.play().catch(() => {

        console.log("Waiting for user interaction to play music.");

    });

}
    title.classList.add("reveal-final");

    setTimeout(()=>{

        name.classList.add("reveal-final");

    },700);

    revealWishes();

}

/* ==========================================================
   WISHES
========================================================== */

function revealWishes(){

    wishes.forEach((wish,index)=>{

        setTimeout(()=>{

            wish.classList.add("reveal-final");

        },index*2600);

    });

    const totalTime=wishes.length*2600+1200;

    setTimeout(()=>{

        startSlideshow();

    },totalTime);

}

/* ==========================================================
   PHOTO SLIDESHOW
========================================================== */

let currentPhoto=0;

function startSlideshow(){

    if(photos.length===0) return;

    photos[0].classList.add("active");

    const slideshow=setInterval(()=>{

        photos[currentPhoto].classList.remove("active");

        currentPhoto++;

        if(currentPhoto>=photos.length){

            clearInterval(slideshow);

            showEnding();

            return;

        }

        photos[currentPhoto].classList.add("active");

    },4500);

}

/* ==========================================================
   FINAL MESSAGE
========================================================== */

function showEnding(){

    ending.classList.add("reveal-final");

}
// 1. Direct function triggered when they click your navigation button
function playBirthdayMusic() {
    const bgMusic = document.getElementById('birthday-music');
    if (bgMusic) {
        bgMusic.volume = 0.4; // Sets volume to 40%
        bgMusic.play()
            .then(() => console.log("Music started successfully via button click!"))
            .catch(err => console.error("Audio failed to play: ", err));
    }
}

// 2. Backup observer: Stops the music if they exit Chapter VII
document.addEventListener('DOMContentLoaded', () => {
    const chapterSeven = document.querySelector('.chapter-seven');
    const bgMusic = document.getElementById('birthday-music');
    
    if (!chapterSeven || !bgMusic) return;

    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                // If Chapter VII loses the 'show' class, kill the music
                if (!chapterSeven.classList.contains('show')) {
                    bgMusic.pause();
                    bgMusic.currentTime = 0;
                }
            }
        });
    });

    observer.observe(chapterSeven, { attributes: true });
});