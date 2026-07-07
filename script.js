 // ================= MENU =================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

nav.classList.toggle("active");

});

}

// ================= CART =================

let cart = 0;

const counter = document.getElementById("cart-count");

const cartButtons = document.querySelectorAll(".cart");

cartButtons.forEach(button=>{

button.addEventListener("click",()=>{

cart++;

counter.innerHTML = cart;

button.innerHTML="✔ ADDED";

setTimeout(()=>{

button.innerHTML="ADD TO CART";

},1000);

});

});

// ================= SIZE =================

const sizeGroups=document.querySelectorAll(".sizes");

sizeGroups.forEach(group=>{

const buttons=group.querySelectorAll("button");

buttons.forEach(btn=>{

btn.addEventListener("click",()=>{

buttons.forEach(b=>{

b.style.background="#181818";

b.style.color="#fff";

});

btn.style.background="#fff";

btn.style.color="#000";

});

});

});

// ================= BUY NOW =================

const buyButtons=document.querySelectorAll(".buy");

buyButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

window.location.href="cart.html";

});

});

// ================= PRODUCT PAGE =================

const images=document.querySelectorAll(".image");

images.forEach(img=>{

img.addEventListener("click",()=>{

window.location.href="product.html";

});

});

// ================= HEADER EFFECT =================

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.background="rgba(0,0,0,.95)";

}else{

header.style.background="rgba(0,0,0,.65)";

}

});
window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});