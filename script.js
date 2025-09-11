// ===== Typing Effect =====
const typingText = document.querySelector(".typing");
const words = [" full stack Web Developer",  "Tech enthusiast"];
let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
  currentWord = words[wordIndex];
  if (!isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 100 : 150);
}
if (typingText) typeEffect();


// ===== Mobile Navbar Toggle =====
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}


// ===== Animate Skill Bars on Scroll =====
// make sure we select the bars
const skillBars = document.querySelectorAll(".skill-bar");

function showSkillBars() {
  skillBars.forEach(bar => {
    const barTop = bar.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (barTop < windowHeight - 50 && !bar.classList.contains("filled")) {
      bar.style.width = bar.getAttribute("data-skill") + "%";
      bar.classList.add("filled"); // mark as filled so it doesn’t re-run
    }
  });
}

// Animate when you click anywhere
window.addEventListener("click", showSkillBars);

// Animate when you hover each bar
skillBars.forEach(bar => {
  bar.addEventListener("mouseenter", () => {
    if (!bar.classList.contains("filled")) {
      bar.style.width = bar.getAttribute("data-skill") + "%";
      bar.classList.add("filled");
    }
  });
});
// ===== Certificate Lightbox =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".certificate-card img").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
  });
});

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

  g
  const toggleBtn = document.getElementById("theme-toggle");

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    // Change icon depending on theme
    if (document.body.classList.contains("light")) {
      toggleBtn.textContent = "☀"; // Light mode
    } else {
      toggleBtn.textContent = "🌙"; // Dark mode
    }
  });
