// ===============================
// NAVBAR SCROLL
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("active");

    } else {

        header.classList.remove("active");

    }

});


// ===============================
// LIGHTBOX IMAGE
// ===============================

const images = document.querySelectorAll(".card img, .gallery-grid img");

const lightbox = document.querySelector(".lightbox");

const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");

images.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = image.src;

        document.body.style.overflow = "hidden";

    });

});

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

    document.body.style.overflow = "auto";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

        document.body.style.overflow = "auto";

    }

});


// ===============================
// SCROLL ANIMATION
// ===============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".card,.testimonial-card,.gallery-grid img,.hero,.section-title")
.forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});


// ===============================
// TESTIMONIAL AUTO SLIDE
// ===============================

const wrapper = document.querySelector(".testimonial-wrapper");

let current = 0;

function slideTestimonial(){

    const cards = document.querySelectorAll(".testimonial-card");

    if(cards.length === 0) return;

    current++;

    if(current >= cards.length){

        current = 0;

    }

    wrapper.scrollTo({

        left: cards[current].offsetLeft,

        behavior:"smooth"

    });

}

setInterval(slideTestimonial,4000);


// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const buttons = document.querySelectorAll("button");

buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        const circle=document.createElement("span");

        const diameter=Math.max(this.clientWidth,this.clientHeight);

        circle.style.width=diameter+"px";

        circle.style.height=diameter+"px";

        circle.classList.add("ripple");

        const rect=this.getBoundingClientRect();

        circle.style.left=e.clientX-rect.left-diameter/2+"px";

        circle.style.top=e.clientY-rect.top-diameter/2+"px";

        const ripple=this.getElementsByClassName("ripple")[0];

        if(ripple){

            ripple.remove();

        }

        this.appendChild(circle);

    });

});


// ===============================
// CART BUTTON ANIMATION
// ===============================

const carts = document.querySelectorAll(".price-cart button");

carts.forEach(cart=>{

    cart.addEventListener("click",()=>{

        cart.classList.add("bounce");

        setTimeout(()=>{

            cart.classList.remove("bounce");

        },600);

    });

});


// ===============================
// HERO PARALLAX
// ===============================

const hero = document.querySelector(".hero");

window.addEventListener("mousemove",(e)=>{

    const x=(window.innerWidth/2-e.pageX)/40;

    const y=(window.innerHeight/2-e.pageY)/40;

    hero.style.transform=`translate(${x}px,${y}px)`;

});


// ===============================
// MENU TOGGLE
// ===============================

const menu=document.querySelector(".menu");

menu.addEventListener("click",()=>{

    menu.classList.toggle("rotate");

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// ===============================
// HOVER CARD EFFECT
// ===============================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        card.style.setProperty("--x",x+"px");

        card.style.setProperty("--y",y+"px");

    });

});


// ===============================
// FLOATING HERO
// ===============================

let angle=0;

setInterval(()=>{

    angle+=0.02;

    hero.style.marginTop=Math.sin(angle)*8+"px";

},20);


// ===============================
// PAGE LOADED
// ===============================

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});