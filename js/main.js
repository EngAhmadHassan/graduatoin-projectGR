/* ========================= */
/* AOS INIT */
/* ========================= */

AOS.init({

duration:1000,
once:true

});

/* ========================= */
/* LOADER */
/* ========================= */

window.addEventListener("load",()=>{

const loader =
document.getElementById("loader");

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},1500);

});

/* ========================= */
/* DARK MODE */
/* ========================= */

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light-mode");

if(document.body.classList.contains("light-mode")){

themeBtn.innerHTML="☀️";

}else{

themeBtn.innerHTML="🌙";

}

});

/* ========================= */
/* MOBILE MENU */
/* ========================= */

const menuBtn =
document.getElementById("menuBtn");

const mobileMenu =
document.querySelector(".mobile-menu");

menuBtn.addEventListener("click",()=>{

mobileMenu.classList.toggle("active");

});

/* ========================= */
/* SCROLL PROGRESS */
/* ========================= */

window.addEventListener("scroll",()=>{

let scrollTop =
document.documentElement.scrollTop;

let scrollHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

let progress =
(scrollTop / scrollHeight) * 100;

document.getElementById(
"progress-bar"
).style.width =
progress + "%";

});

/* ========================= */
/* COUNTERS */
/* ========================= */

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter =
entry.target;

const target =
+counter.dataset.target;

let count = 0;

const speed = target / 120;

const update = ()=>{

count += speed;

if(count < target){

counter.innerText =
Math.floor(count);

requestAnimationFrame(update);

}else{

counter.innerText =
target + "+";

}

}

update();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});

/* ========================= */
/* FLOATING SYMBOLS */
/* ========================= */

const symbols =
document.querySelectorAll(
".floating-symbol"
);

symbols.forEach(symbol=>{

let randomX =
Math.random() * 40 - 20;

let randomY =
Math.random() * 40 - 20;

setInterval(()=>{

symbol.style.transform =
`translate(${randomX}px,${randomY}px)`;

randomX =
Math.random()*40-20;

randomY =
Math.random()*40-20;

},3000);

});

/* ========================= */
/* NAVBAR SCROLL EFFECT */
/* ========================= */

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY > 50){

navbar.style.background =
"rgba(0,0,0,.75)";

navbar.style.boxShadow =
"0 10px 30px rgba(0,0,0,.3)";

}else{

navbar.style.background =
"rgba(0,0,0,.3)";

navbar.style.boxShadow =
"none";

}

});

/* ========================= */
/* HERO PARALLAX */
/* ========================= */

window.addEventListener("mousemove",(e)=>{

const spiral =
document.querySelector(".spiral-bg");

const x =
(e.clientX / window.innerWidth) - .5;

const y =
(e.clientY / window.innerHeight) - .5;

spiral.style.transform =
`translate(${x*20}px,${y*20}px)`;

});

/* ========================= */
/* SMOOTH REVEAL */
/* ========================= */

// const revealElements =
// document.querySelectorAll(
// ".chapter-card,.feature-card,.stat-card"
// );

// const revealObserver =
// new IntersectionObserver(entries=>{

// entries.forEach(entry=>{

// if(entry.isIntersecting){

// entry.target.classList.add("show");

// }

// });

// });

// revealElements.forEach(item=>{

// revealObserver.observe(item);

// });

/* ========================= */
/* CTA BUTTON EFFECT */
/* ========================= */

const buttons =
document.querySelectorAll(".btn");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform =
"translateY(-5px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform =
"translateY(0px) scale(1)";

});

});

/* ========================= */
/* YEAR AUTO */
/* ========================= */

const year =
new Date().getFullYear();

const yearElement =
document.getElementById("year");

if(yearElement){

yearElement.innerText = year;

}

