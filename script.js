/*==================================================
SHORMAY ENTERPRISES
Premium JavaScript
Part 1
==================================================*/

//==============================
// LOADER
//==============================

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.classList.add("hidden");

}

});

//==============================
// STICKY HEADER
//==============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.background="rgba(0,0,0,.85)";
header.style.boxShadow="0 10px 30px rgba(0,0,0,.4)";

}else{

header.style.background="rgba(0,0,0,.35)";
header.style.boxShadow="none";

}

});

//==============================
// SCROLL PROGRESS BAR
//==============================

const progress=document.querySelector(".progress");

window.addEventListener("scroll",()=>{

let total=document.documentElement.scrollHeight-window.innerHeight;

let percent=(window.scrollY/total)*100;

if(progress){

progress.style.width=percent+"%";

}

});

//==============================
// SCROLL REVEAL
//==============================

const revealElements=document.querySelectorAll(".reveal");

function reveal(){

revealElements.forEach(item=>{

let top=item.getBoundingClientRect().top;

let visible=120;

if(top<window.innerHeight-visible){

item.classList.add("active");

}

});

}

window.addEventListener("scroll",reveal);

reveal();

//==============================
// ACTIVE NAVIGATION
//==============================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.clientHeight;

if(window.scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

//==============================
// SMOOTH SCROLL
//==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

//==============================
// PRODUCT CARD HOVER
//==============================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-15px) scale(1.02)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});

//==============================
// HERO FADE
//==============================

const hero=document.querySelector(".hero-text");

window.addEventListener("scroll",()=>{

let value=window.scrollY;

if(hero){

hero.style.opacity=1-value/700;

hero.style.transform=`translateY(${value*0.25}px)`;

}

});

//==============================
// FLOATING WHATSAPP
//==============================

const whatsapp=document.querySelector(".whatsapp");

if(whatsapp){

setInterval(()=>{

whatsapp.classList.toggle("glow");

},1200);

}

//==============================
// BACK TO TOP BUTTON
//==============================

const topBtn=document.createElement("div");

topBtn.innerHTML='<i class="fas fa-chevron-up"></i>';

topBtn.className="top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText=`

position:fixed;
right:30px;
bottom:110px;
width:55px;
height:55px;
display:flex;
justify-content:center;
align-items:center;
border-radius:50%;
background:#D4AF37;
color:#000;
font-size:26px;
cursor:pointer;
opacity:0;
transition:.3s;
z-index:999;

`;

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.opacity="1";

}else{

topBtn.style.opacity="0";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

console.log("Shormay Enterprises Loaded Successfully");
/*==================================================
SHORMAY ENTERPRISES
Premium JavaScript
Part 2
==================================================*/

//==============================
// MOBILE MENU
//==============================

const menuBtn=document.querySelector(".menu-btn");
const nav=document.querySelector("nav");

if(menuBtn){

menuBtn.onclick=()=>{

nav.classList.toggle("show");

menuBtn.classList.toggle("active");

}

}

//==============================
// PRODUCT SEARCH
//==============================

const search=document.querySelector("#search");

if(search){

search.addEventListener("keyup",()=>{

let value=search.value.toLowerCase();

document.querySelectorAll(".card").forEach(card=>{

let text=card.innerText.toLowerCase();

card.style.display=text.includes(value)?"block":"none";

});

});

}

//==============================
// LIGHTBOX
//==============================

const images=document.querySelectorAll(".card img");

const lightbox=document.createElement("div");

lightbox.style.cssText=`
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,.92);
display:none;
justify-content:center;
align-items:center;
z-index:99999;
cursor:pointer;
`;

document.body.appendChild(lightbox);

const bigImage=document.createElement("img");

bigImage.style.cssText=`
max-width:90%;
max-height:90%;
border-radius:20px;
box-shadow:0 0 40px rgba(212,175,55,.5);
`;

lightbox.appendChild(bigImage);

images.forEach(img=>{

img.onclick=()=>{

lightbox.style.display="flex";

bigImage.src=img.src;

};

});

lightbox.onclick=()=>{

lightbox.style.display="none";

};

//==============================
// 3D CARD EFFECT
//==============================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

let rect=card.getBoundingClientRect();

let x=e.clientX-rect.left;

let y=e.clientY-rect.top;

let rotateX=((y/rect.height)-0.5)*18;

let rotateY=((x/rect.width)-0.5)*-18;

card.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.04)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(900px) rotateX(0) rotateY(0) scale(1)";

});

});

//==============================
// HERO PARALLAX
//==============================

window.addEventListener("mousemove",(e)=>{

const hero=document.querySelector(".hero");

if(!hero)return;

let x=(e.clientX/window.innerWidth)*30;

let y=(e.clientY/window.innerHeight)*30;

hero.style.backgroundPosition=

`${50+x/3}% ${50+y/3}%`;

});

//==============================
// MOUSE GLOW
//==============================

const glow=document.createElement("div");

glow.style.cssText=`

position:fixed;

width:22px;

height:22px;

border-radius:50%;

background:#D4AF37;

pointer-events:none;

filter:blur(10px);

z-index:999999;

transition:.05s;

`;

document.body.appendChild(glow);

window.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX-11+"px";

glow.style.top=e.clientY-11+"px";

});

//==============================
// BUY BUTTON EFFECT
//==============================

document.querySelectorAll(".buy").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.letterSpacing="2px";

btn.style.transform="scale(1.06)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.letterSpacing="0";

btn.style.transform="scale(1)";

});

});

//==============================
// FAVORITE BUTTON
//==============================

document.querySelectorAll(".card").forEach(card=>{

const heart=document.createElement("div");

heart.innerHTML = '<i class="far fa-heart"></i>';

heart.style.cssText=`

position:absolute;

top:18px;

right:18px;

font-size:28px;

cursor:pointer;

color:white;

`;

card.style.position="relative";

card.appendChild(heart);

heart.onclick=()=>{

	heart.classList.toggle('liked');

	if(heart.classList.contains('liked')){

		heart.innerHTML = '<i class="fas fa-heart"></i>';

		heart.style.color = 'red';

	} else {

		heart.innerHTML = '<i class="far fa-heart"></i>';

		heart.style.color = 'white';

	}

};

});

//==============================
// SCROLL TITLE
//==============================

window.addEventListener("scroll",()=>{

let y=window.scrollY;

document.title=

y>150

?"Shormay Enterprises"

:"Premium Photo Frames";

});

console.log("Premium Features Loaded");
/*==================================================
SHORMAY ENTERPRISES
Premium JavaScript
Part 3
==================================================*/

//==============================
// COUNTER ANIMATION
//==============================

const counters=document.querySelectorAll(".counter");

const runCounter=()=>{

counters.forEach(counter=>{

const target=+counter.dataset.target;

let count=0;

const speed=target/120;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count);

requestAnimationFrame(update);

}else{

counter.innerText=target;

}

};

update();

});

};

const counterSection=document.querySelector(".counter-section");

if(counterSection){

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

runCounter();

observer.disconnect();

}

});

});

observer.observe(counterSection);

}

//==============================
// TESTIMONIAL SLIDER
//==============================

const testimonials=document.querySelectorAll(".testimonial");

let testimonialIndex=0;

function showTestimonials(){

testimonials.forEach(item=>{

item.style.display="none";

});

if(testimonials.length){

testimonialIndex++;

if(testimonialIndex>testimonials.length){

testimonialIndex=1;

}

testimonials[testimonialIndex-1].style.display="block";

setTimeout(showTestimonials,4000);

}

}

showTestimonials();

//==============================
// AUTO PRODUCT SLIDER
//==============================

const slider=document.querySelector(".slider");

if(slider){

let position=0;

setInterval(()=>{

position-=320;

if(Math.abs(position)>=slider.scrollWidth-slider.clientWidth){

position=0;

}

slider.style.transform=`translateX(${position}px)`;

},3000);

}

//==============================
// CONTACT FORM VALIDATION
//==============================

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=form.querySelector("input[name='name']");

const email=form.querySelector("input[name='email']");

const message=form.querySelector("textarea");

if(name.value.trim()===""){

toast("Please enter your name");

return;

}

if(email.value.trim()===""){

toast("Please enter your email");

return;

}

if(message.value.trim()===""){

toast("Please enter your message");

return;

}

toast("Thank you — your message has been sent. We will reply within 24 hours.");

form.reset();

});

}

//==============================
// TOAST NOTIFICATION
//==============================

function toast(text){

const box=document.createElement("div");

box.innerHTML=text;

box.style.cssText=`

position:fixed;
top:30px;
right:30px;
background:#D4AF37;
color:#000;
padding:16px 25px;
border-radius:12px;
font-weight:600;
z-index:999999;
box-shadow:0 10px 30px rgba(0,0,0,.4);

`;

document.body.appendChild(box);

setTimeout(()=>{

box.remove();

},2500);

}

//==============================
// IMAGE FADE
//==============================

document.querySelectorAll("img").forEach(img=>{

img.onload=()=>{

img.style.opacity="0";

setTimeout(()=>{

img.style.transition=".7s";

img.style.opacity="1";

},50);

};

});

//==============================
// CURRENT YEAR
//==============================

const year=document.querySelector(".year");

if(year){

year.innerHTML=new Date().getFullYear();

}

//==============================
// HERO TEXT TYPING
//==============================

const typing=document.querySelector(".typing");

if(typing){

const text="Premium Customized Photo Frames";

let i=0;

function type(){

if(i<text.length){

typing.innerHTML+=text.charAt(i);

i++;

setTimeout(type,80);

}

}

typing.innerHTML="";

type();

}

//==============================
// WHATSAPP ORDER BUTTON
//==============================

// By default, `.buy` links should follow their href (Meesho).
// Only attach WhatsApp-order behavior to buttons explicitly marked with `.whatsapp-order`.
document.querySelectorAll(".buy.whatsapp-order").forEach(button=>{

	button.addEventListener("click",(e)=>{

		e.preventDefault();

		const product = button.parentElement.querySelector("h3")?.innerText || "product";

		const phone = "919461864425";

		const message = `Hello Shormay Enterprises, I want to order: ${product}`;

		window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");

	});

});

//==============================
// SCROLL TO TOP
//==============================

window.addEventListener("keydown",(e)=>{

if(e.key==="Home"){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

});

//==============================
// PREVENT RIGHT CLICK (OPTIONAL)
//==============================

// document.addEventListener("contextmenu",(e)=>{

// e.preventDefault();

// });

//==============================
// CONSOLE BRANDING
//==============================

console.log("%cShormay Enterprises","font-size:30px;color:#D4AF37;font-weight:bold;");

console.log("%cPremium Photo Frames","font-size:18px;color:white;");

console.log("Website Loaded Successfully ??");