
let name = "Malaika";
const site = "GrowthLift";

let greeting = "Hello World";
let price = 150000;
let isOnline = true;

let skills = ["HTML", "CSS", "JavaScript"];

let intern = {
    name: "Malaika",
    week: 2,
    city: "Lahore"
};


function greet(name){
    return "Hello " + name;
}


const greetArrow = (name) => "Hello " + name;


for(let i=0;i<7;i++){
    console.log(i);
}


skills.forEach(skill=>{
    console.log(skill);
});


if(isOnline){
    console.log("User is online");
}
else{
    console.log("Offline");
}

console.log(`Welcome ${site}, ${name}!`);


const heading=document.querySelector("h1");
console.log(heading.textContent);

const cards=document.querySelectorAll(".card");
console.log(cards.length);

cards.forEach(card=>{
    console.log(card.textContent);
});

const hero=document.getElementById("hero");
console.log(hero.textContent);


heading.textContent="Hello from JavaScript!";
heading.style.color="#000000";



document.querySelector(".card").classList.add("highlighted");
document.querySelector(".card").classList.remove("highlighted");
document.querySelector(".card").classList.toggle("highlighted");


const tabs=document.querySelectorAll(".tab-btn");
const panels=document.querySelectorAll(".tab-content");

tabs.forEach(tab=>{

    tab.addEventListener("click",()=>{

        const target=tab.dataset.tab;

        tabs.forEach(t=>{
            t.classList.remove("active");
        });

        tab.classList.add("active");

        panels.forEach(panel=>{

            panel.classList.remove("active");

            if(panel.dataset.panel===target){
                panel.classList.add("active");
            }

        });

    });

});

// ===========================
// API Mini App
// ===========================

const quoteText = document.getElementById("quote-text");
const newQuoteBtn = document.getElementById("new-quote");

async function getQuote() {

    quoteText.textContent = "Loading...";

    try {

        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Network response was not OK");
        }

        const data = await response.json();

        quoteText.textContent = `"${data.quote}" — ${data.author}`;

    } catch (error) {

        console.error(error);
        quoteText.textContent = "Failed to load quote.";

    }

}

// Load a quote when the page opens
getQuote();

// Load a new quote when button is clicked
newQuoteBtn.addEventListener("click", getQuote);
