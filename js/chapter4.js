/* ==========================================================
   CHAPTER IV ENGINE
========================================================== */

function revealChapterFour(){

    const chapter = document.querySelector("#chapter-four");

    const moon = document.querySelector(".background-moon");

    const button = document.querySelector("#chapter-four .chapter-four-button");

    const items = [

        document.querySelector("#chapter-four .gold-line"),
        document.querySelector("#chapter-four .chapter-title"),
        document.querySelector("#chapter-four .chapter-subtitle"),
        document.querySelector("#chapter-four .chapter-four-photo"),
        ...document.querySelectorAll("#chapter-four .chapter4-line")

    ];

    items.forEach((item,index)=>{

        if(!item) return;

        item.classList.remove("reveal-ch4");

        setTimeout(()=>{

            item.classList.add("reveal-ch4");

            if(moon){

                moon.classList.remove("pulse");
                void moon.offsetWidth;
                moon.classList.add("pulse");

            }

            if(item.textContent.includes("rainbow")){

                chapter.classList.add("weather-clear");

            }

        },index*1700);

    });

    button.classList.remove("reveal-ch4");

    setTimeout(()=>{

        button.classList.add("reveal-ch4");

    },items.length*1700+3000);

}