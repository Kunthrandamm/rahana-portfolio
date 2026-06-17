/* ==========================
   LOADER
========================== */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 800);

});

/* ==========================
   DARK MODE
========================== */

const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        localStorage.setItem("theme", "dark");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        localStorage.setItem("theme", "light");
    }

});

/* Restore Theme */

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    const icon = document.querySelector(".theme-toggle i");

    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");

}

/* ==========================
   MOBILE MENU
========================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});

/* Close Menu on Click */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

/* ==========================
   COUNTER ANIMATION
========================== */

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounters() {

    if (counterStarted) return;

    counterStarted = true;

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        let count = 0;

        const speed = target / 80;

        const update = () => {

            if (count < target) {

                count += speed;

                counter.innerText = Math.ceil(count);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        };

        update();

    });

}

/* ==========================
   SKILL BARS
========================== */

const skillBars = document.querySelectorAll(".progress-bar");

let skillStarted = false;

function animateSkills() {

    if (skillStarted) return;

    skillStarted = true;

    skillBars.forEach(bar => {

        const width = bar.dataset.width;

        setTimeout(() => {

            bar.style.width = width;

        }, 200);

    });

}

/* ==========================
   SCROLL REVEAL
========================== */

const revealElements = document.querySelectorAll(
    ".glass-card, .skill, .timeline-item, .edu-card, .contact-card, .stat-card"
);

revealElements.forEach(el => {
    el.classList.add("reveal");
});

function revealOnScroll() {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const boxTop = element.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {

            element.classList.add("active");

        }

    });

}

/* ==========================
   SECTION OBSERVER
========================== */

const statsSection = document.querySelector(".stats");
const skillsSection = document.querySelector(".skills");

window.addEventListener("scroll", () => {

    revealOnScroll();

    const statsTop = statsSection.getBoundingClientRect().top;

    const skillsTop = skillsSection.getBoundingClientRect().top;

    if (statsTop < window.innerHeight - 100) {
        startCounters();
    }

    if (skillsTop < window.innerHeight - 100) {
        animateSkills();
    }

});

/* Run Once */

revealOnScroll();

/* ==========================
   NAVBAR SCROLL EFFECT
========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(255,255,255,0.85)";

        navbar.style.backdropFilter =
            "blur(15px)";

        navbar.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.08)";

    } else {

        navbar.style.background =
            "rgba(255,255,255,.15)";

        navbar.style.boxShadow =
            "none";

    }

});

/* ==========================
   SMOOTH ACTIVE MENU
========================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (
            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active-link");
        }

    });

});

/* ==========================
   FLOATING BACKGROUND EFFECT
========================== */

const hero = document.querySelector(".hero");

document.addEventListener("mousemove", (e) => {

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    hero.style.backgroundPosition =
        `${x * 20}px ${y * 20}px`;

});

/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
"%cRahana Raj T Portfolio Website",
"color:#0b74ff;font-size:18px;font-weight:bold;"
);

console.log(
"%cDeveloped for GitHub + Cloudflare Pages",
"color:#00a8ff;font-size:14px;"
);