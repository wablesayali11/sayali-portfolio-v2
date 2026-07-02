// =========================
// Typing Animation
// =========================

var typed = new Typed("#typing", {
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


// =========================
// Scroll Progress Bar
// =========================

window.addEventListener("scroll", function () {

    let scrollTop = document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";

});
// =========================
// Skills Progress Animation
// =========================

const skillsSection = document.querySelector(".skills");
const progressBars = document.querySelectorAll(".skill-progress");

let skillsAnimated = false;

window.addEventListener("scroll", () => {

    if (!skillsSection || skillsAnimated) return;

    const sectionTop = skillsSection.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 150;

    if (sectionTop < triggerPoint) {

        progressBars.forEach(bar => {

            const value = bar.getAttribute("data-progress");
            bar.style.width = value + "%";

        });

        skillsAnimated = true;
    }

});
// =========================
// Active Navigation
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});
// =========================
// Scroll Reveal Animation
// =========================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    const windowHeight = window.innerHeight;

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < windowHeight - 120) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

// Run once when page loads
revealSections();
// =========================
// Back To Top Button
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.classList.add("show");

    }

    else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});