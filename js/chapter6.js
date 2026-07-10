/* ==========================================================
   PROJECT AURORA
   CHAPTER VI ENGINE
========================================================== */

const reasons = [

{
title:"Your Smile",
text:"Because your smile has a way of making even the heaviest days feel lighter. Every time you smile, it reminds me that happiness can be as simple as seeing you."
},

{
title:"Your Eyes",
text:"Because your eyes are my favorite place to get lost. They hold a calmness that no words can explain, and every glance feels like coming home."
},

{
title:"Your Kind Heart",
text:"Because your kindness isn't something you try to show—it is simply who you are. It is one of the most beautiful things about you."
},

{
title:"The Rainy Day",
text:"Because the day we met in the rain didn't feel ordinary. It felt as though the world had quietly decided to bring our paths together."
},

{
title:"The Rainbow",
text:"Because when the rainbow appeared after we met, my heart wanted to believe it wasn't just nature—it was the universe smiling at us."
},

{
title:"Our First Hug",
text:"Because that first hug made time stand still. For a moment, nothing else in the world mattered except being close to you."
},

{
title:"Our First Kiss",
text:"Because our first kiss wasn't perfect—it was real, gentle, nervous, and unforgettable. That's why it will always remain precious to me."
},

{
title:"Your Little Push",
text:"Because even that tiny playful push on the stairs became one of my favorite memories. The smallest moments with you somehow become the biggest memories."
},

{
title:"Your Voice",
text:"Because hearing your voice instantly makes an ordinary day feel brighter, no matter how tired or stressed I am."
},

{
title:"Your Laugh",
text:"Because your laughter is the kind of sound I never get tired of hearing. It feels like music that my heart remembers."
},

{
title:"Your Strength",
text:"Because you've faced challenges that many people don't see, yet you continue to move forward with courage and grace."
},

{
title:"Your Dreams",
text:"Because I love the dreams you carry. I want to be someone who cheers for every one of them and celebrates every victory beside you."
},

{
title:"The Peace You Bring",
text:"Because with you, silence is never awkward. Even doing nothing together feels meaningful."
},

{
title:"The Person You Are",
text:"Because you never pretend to be someone else. The real you is already more wonderful than words can describe."
},

{
title:"Your Presence",
text:"Because when you're around, the world somehow feels softer, calmer, and a little more beautiful."
},

{
title:"Your Little Habits",
text:"Because the little things you do without realizing—the expressions, the gestures, the tiny moments—are the things I end up loving the most."
},

{
title:"You Inspire Me",
text:"Because knowing you makes me want to become a better man—not because you ask me to, but because you inspire me to."
},

{
title:"The Way You Changed Me",
text:"Because before you, I didn't know someone could quietly change the way I looked at life simply by existing."
},

{
title:"Every Memory",
text:"Because every memory we've made, no matter how small, has found a permanent place inside my heart."
},

{
title:"My Favorite Chapter",
text:"Because if my life were a book, meeting you would always be my favorite chapter."
},

{
title:"Today",
text:"Because today isn't just your birthday. Today is the day the world received someone who would one day become my greatest blessing."
},

{
title:"Tomorrow",
text:"Because every tomorrow feels exciting when I imagine creating more memories with you."
},

{
title:"The Greatest Reason",
text:"Because after all these reasons, the truth is simple... I don't love you because of twenty-three different things. I love you because you are you. Happy 23rd Birthday, my beautiful Sanuu. Thank you for existing, for walking into my life, and for giving my heart a place it never wants to leave. ❤️"
}

];

let currentReason = 0;

const chapter = document.querySelector("#chapter-six");

const card = document.querySelector(".reason-card");

const counter = document.getElementById("currentReason");

const title = document.getElementById("secretTitle");

const text = document.getElementById("reasonText");

const next = document.getElementById("nextReason");

const prev = document.getElementById("prevReason");

const moon = document.querySelector(".background-moon");

/* ==========================================================
   CHAPTER REVEAL
========================================================== */

function revealChapterSix(){

    const items=[

        document.querySelector("#chapter-six .chapter-header"),

        document.querySelector(".reason-card"),

        document.querySelector(".heart-circle"),

        document.querySelector(".reason-counter"),

        document.querySelector("#secretTitle"),

        document.querySelector(".reason-divider"),

        document.querySelector("#reasonText"),

        document.querySelector(".reason-decoration"),

        document.querySelector(".reason-buttons")

    ];

    items.forEach((item,index)=>{

        if(!item) return;

        setTimeout(()=>{

            item.classList.add("reveal-ch6");

        },index*350);

    });

}

/* ==========================================================
   HEART PARTICLES
========================================================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.className="floating-heart";

    heart.innerHTML="❤";

    heart.style.left=(45+Math.random()*10)+"%";

    heart.style.fontSize=(14+Math.random()*16)+"px";

    heart.style.color=
    ["#ff5c8a","#ff85b5","#ffd1dc"][Math.floor(Math.random()*3)];

    card.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },2800);

}

/* ==========================================================
   TYPEWRITER
========================================================== */

function typeText(element,message,speed){

    element.innerHTML="";

    element.classList.add("typing");

    let i=0;

    const timer=setInterval(()=>{

        element.innerHTML+=message.charAt(i);

        i++;

        if(i>=message.length){

            clearInterval(timer);

            element.classList.remove("typing");

        }

    },speed);

}

/* ==========================================================
   LOAD REASON
========================================================== */

function loadReason(){

    counter.textContent=
    String(currentReason+1).padStart(2,"0");

    typeText(title,reasons[currentReason].title,45);

    setTimeout(()=>{

        typeText(text,reasons[currentReason].text,20);

    },500);

}

/* ==========================================================
   CARD CHANGE
========================================================== */

/* ==========================================================
   CARD CHANGE
========================================================== */

function changeReason(direction){

    card.classList.remove("active");
    card.classList.remove("flip");

    void card.offsetWidth;

    card.classList.add("active");
    card.classList.add("flip");

    for(let i=0;i<10;i++){

        setTimeout(createHeart,i*80);

    }

    if(moon){

        moon.classList.remove("pulse");
        void moon.offsetWidth;
        moon.classList.add("pulse");

    }

    setTimeout(()=>{

        currentReason += direction;

        loadReason();

    },450);

    setTimeout(()=>{

        card.classList.remove("flip");
        card.classList.remove("active");

    },900);

}
/* ==========================================================
   BUTTONS
========================================================== */

next.addEventListener("click",()=>{

    if(currentReason < reasons.length-1){

        changeReason(1);

    }

    else{

        const chapterSeven=document.querySelector("#chapter-seven");

        chapterSeven.classList.add("show");

        chapterSeven.scrollIntoView({

            behavior:"smooth"

        });

        revealChapterSeven();

    }

});

/* ==========================================================
   START
========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    revealChapterSix();

    loadReason();

});