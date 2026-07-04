// ==========================================
// Portfolio Script - Sayali Wable
// ==========================================


// ==========================
// Typing Animation
// ==========================

new Typed("#typing", {
    strings: [
        "Frontend Developer",
        "Java Developer",
        "Backend Learner",
        "Engineering Student"
    ],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1500,
    loop: true
});


// ==========================
// DOM Elements
// ==========================

const progressBar = document.getElementById("progress-bar");
const skillsSection = document.querySelector(".skills");
const progressBars = document.querySelectorAll(".skill-progress");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
const revealElements = document.querySelectorAll(".reveal");
const topBtn = document.getElementById("topBtn");

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".nav-links");

let skillsAnimated = false;


// ==========================
// Scroll Events
// ==========================

window.addEventListener("scroll", () => {

    progressScroll();

    animateSkills();

    activeNavigation();

    revealSections();

    backToTop();

});


// ==========================
// Progress Bar
// ==========================

function progressScroll(){

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

}


// ==========================
// Skills Animation
// ==========================

function animateSkills(){

    if(!skillsSection || skillsAnimated) return;

    const sectionTop =
        skillsSection.getBoundingClientRect().top;

    if(sectionTop < window.innerHeight - 150){

        progressBars.forEach(bar=>{

            bar.style.width =
                bar.dataset.progress + "%";

        });

        skillsAnimated = true;

    }

}


// ==========================
// Active Navbar
// ==========================

function activeNavigation(){

    let current = "";

    sections.forEach(section=>{

        if(window.scrollY >= section.offsetTop - 150){

            current = section.id;

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

}


// ==========================
// Scroll Reveal
// ==========================

function revealSections(){

    revealElements.forEach(item=>{

        if(item.getBoundingClientRect().top
            < window.innerHeight - 120){

            item.classList.add("active");

        }

    });

}

revealSections();


// ==========================
// Back To Top
// ==========================

function backToTop(){

    if(window.scrollY > 400){

        topBtn.classList.add("show");

    }

    else{

        topBtn.classList.remove("show");

    }

}

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ==========================
// Mobile Menu
// ==========================

if(menuToggle){

    menuToggle.addEventListener("click",()=>{

        mobileMenu.classList.toggle("active");

        if(mobileMenu.classList.contains("active")){

            menuToggle.innerHTML =
            '<i class="fas fa-times"></i>';

        }

        else{

            menuToggle.innerHTML =
            '<i class="fas fa-bars"></i>';

        }

    });

}


// Close Menu After Clicking Link

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        if(mobileMenu){

            mobileMenu.classList.remove("active");

        }

        if(menuToggle){

            menuToggle.innerHTML =
            '<i class="fas fa-bars"></i>';

        }

    });

});
// =========================
// EmailJS Contact Form
// =========================

emailjs.init("Oh9MBFGABG2ei2n42");

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const button = this.querySelector("button");

        button.innerHTML = "Sending...";
        button.disabled = true;

        emailjs.sendForm(
            "service_6eeovfy",
            "template_munlk6f",
            this
        )

        .then(() => {

            alert("✅ Message sent successfully!");

            contactForm.reset();

            button.innerHTML = "Send Message";
            button.disabled = false;

        })

        .catch((error) => {

            console.error(error);

            alert("❌ Failed to send message.");

            button.innerHTML = "Send Message";
            button.disabled = false;

        });

    });

}