/*=========================================
            PORTFOLIO JAVASCRIPT
=========================================*/

// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1000);

});

// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// =========================
// BACK TO TOP BUTTON
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// =========================
// SCROLL PROGRESS BAR
// =========================

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

});

// =========================
// TYPING EFFECT
// =========================

const typingElement = document.getElementById("typing");

const words = [

    "Software Developer",
    "Frontend Developer",
    "Web Developer",
    "Problem Solver"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();

// =========================
// SKILL BAR ANIMATION
// =========================

const skillBars = document.querySelectorAll(".skill-bar span");

function animateSkills() {

    skillBars.forEach(bar => {

        const rect = bar.getBoundingClientRect();

        if (rect.top < window.innerHeight - 80) {

            bar.style.width = bar.dataset.width;

        }

    });

}

window.addEventListener("scroll", animateSkills);
animateSkills();

// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function runCounters() {

    if (counterStarted) return;

    const section = document.querySelector("#achievements");

    if (!section) return;

    const rect = section.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target = +counter.dataset.target;

            let count = 0;

            const increment = target / 80;

            const update = () => {

                count += increment;

                if (count < target) {

                    counter.textContent =
                        Math.floor(count);

                    requestAnimationFrame(update);

                } else {

                    counter.textContent = target;

                }

            };

            update();

        });

    }

}

window.addEventListener("scroll", runCounters);

// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(

    ".section, .project-card, .service-card, .skill-card, .testimonial-card, .counter-card"

);

revealElements.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = "all .8s ease";

});

function revealOnScroll() {

    revealElements.forEach(item => {

        const rect = item.getBoundingClientRect();

        if (rect.top < window.innerHeight - 100) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// =========================
// NAVBAR SHADOW
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(8,12,30,.95)";
        navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.3)";

    } else {

        navbar.style.background =
            "rgba(10,10,20,.45)";

        navbar.style.boxShadow = "none";

    }

});

// =========================
// RIPPLE BUTTON EFFECT
// =========================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(e) {

        const circle = document.createElement("span");

        const diameter = Math.max(

            this.clientWidth,
            this.clientHeight

        );

        circle.style.width = circle.style.height =
            diameter + "px";

        circle.style.position = "absolute";
        circle.style.borderRadius = "50%";
        circle.style.background =
            "rgba(255,255,255,.35)";
        circle.style.pointerEvents = "none";

        circle.style.left =
            e.offsetX - diameter / 2 + "px";

        circle.style.top =
            e.offsetY - diameter / 2 + "px";

        circle.style.transform = "scale(0)";
        circle.style.transition = "transform .6s, opacity .6s";

        this.appendChild(circle);

        requestAnimationFrame(() => {

            circle.style.transform = "scale(3)";
            circle.style.opacity = "0";

        });

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});

// Make ripple work correctly
document.querySelectorAll(".btn").forEach(btn => {

    btn.style.position = "relative";
    btn.style.overflow = "hidden";

});