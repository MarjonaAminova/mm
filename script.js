// Contact form
function sendMessage() {
    alert("✅ Xabaringiz muvaffaqiyatli yuborildi!");
}

// Scroll to Top
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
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

// Dark / Light Mode
const themeBtn = document.getElementById("themeBtn");
let darkMode = true;

themeBtn.addEventListener("click", () => {
    if (darkMode) {
        document.body.style.background = "#f5f5f5";
        document.body.style.color = "#111";
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.body.style.background = "#0f172a";
        document.body.style.color = "#fff";
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    darkMode = !darkMode;
});

// Fade-in animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "0.8s";
    observer.observe(section);
});

// Typing Effect
const text = "Frontend Developer";
const target = document.querySelector(".hero-text p");

let i = 0;

function typing() {
    if (i < text.length) {
        target.innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 100);
    }
}

target.innerHTML = "";
typing();

// Current Year
const footer = document.querySelector("footer p");
footer.innerHTML = `© ${new Date().getFullYear()} Marjona Portfolio. Barcha huquqlar himoyalangan.`;

// Navbar active link
const links = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    links.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});