/* ==========================================================
   CHAPTER V ENGINE
========================================================== */

function revealChapterFive(){

    const moon = document.querySelector(".background-moon");

    const button = document.querySelector("#chapter-five .chapter-five-button");

    const items = [

        document.querySelector("#chapter-five .gold-line"),

        document.querySelector("#chapter-five .chapter-title"),

        document.querySelector("#chapter-five .chapter-subtitle"),

        ...document.querySelectorAll("#chapter-five .chapter5-line")

    ];

    button.classList.remove("reveal-ch5");

    items.forEach((item,index)=>{

        if(!item) return;

        item.classList.remove("reveal-ch5");

        setTimeout(()=>{

            item.classList.add("reveal-ch5");

            if(moon){

                moon.classList.remove("pulse");

                void moon.offsetWidth;

                moon.classList.add("pulse");

            }

        },index*1800);

    });

    const delay = items.length*1800+3000;

    setTimeout(()=>{

        button.classList.add("reveal-ch5");

    },delay);

}