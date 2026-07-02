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