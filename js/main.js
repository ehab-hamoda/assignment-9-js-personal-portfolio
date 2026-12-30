/* start Dark and light mode */
var html = document.documentElement;
var themeButton = document.getElementById("theme-toggle-button");

function setTheme(theme) {
  if (theme === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }

  html.setAttribute("data-bs-theme", theme);
  themeButton.setAttribute("aria-pressed", theme === "dark");
}

// Use the saved theme, or dark for the first visit
setTheme(localStorage.getItem("theme") || "dark");

themeButton.addEventListener("click", function () {
  var theme = "dark";

  if (html.classList.contains("dark")) {
    theme = "light";
  }

  setTheme(theme);
  localStorage.setItem("theme", theme);
});
/* end Dark and light mode */


/* start Scroll to top and active link */
var topButton = document.getElementById("scroll-to-top");
var navLinks = document.querySelectorAll(".nav-links a");

function handleScroll() {
  // Show the button after scrolling down
  if (window.scrollY >= 400) {
    topButton.classList.add("show");
  } else {
    topButton.classList.remove("show");
  }

  // Find the section that is on the screen now
  var currentId = "#hero-section";

  for (var i = 0; i < navLinks.length; i++) {
    var id = navLinks[i].getAttribute("href");
    var section = document.querySelector(id);

    if (section.getBoundingClientRect().top <= 150) {
      currentId = id;
    }
  }

  // Color only the link of this section
  for (var j = 0; j < navLinks.length; j++) {
    if (navLinks[j].getAttribute("href") === currentId) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", handleScroll);
handleScroll();

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
/* end Scroll to top and active link */


/* start Portfolio tabs */
var filters = document.querySelectorAll(".portfolio-filter");
var projects = document.querySelectorAll(".portfolio-item");

filters.forEach(function (button) {
  button.addEventListener("click", function () {
    var filter = button.getAttribute("data-filter");

    // Make the clicked tab the active one
    filters.forEach(function (item) {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Show the projects of this category only
    projects.forEach(function (project) {
      var category = project.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        project.classList.remove("d-none");
      } else {
        project.classList.add("d-none");
      }
    });
  });
});
/* end Portfolio tabs */


/* start Settings sidebar */
var sidebar = document.getElementById("settings-sidebar");
var settingsButton = document.getElementById("settings-toggle");
var closeButton = document.getElementById("close-settings");

function openSidebar() {
  sidebar.classList.add("open");
  settingsButton.classList.add("open");
  sidebar.setAttribute("aria-hidden", "false");
  settingsButton.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  settingsButton.classList.remove("open");
  sidebar.setAttribute("aria-hidden", "true");
  settingsButton.setAttribute("aria-expanded", "false");
}

settingsButton.addEventListener("click", function () {
  if (sidebar.classList.contains("open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeButton.addEventListener("click", closeSidebar);

// Close the sidebar when clicking outside it
document.addEventListener("click", function (event) {
  if (!sidebar.contains(event.target) && !settingsButton.contains(event.target)) {
    closeSidebar();
  }
});
/* end Settings sidebar */


/* start Fonts */
var fontButtons = document.querySelectorAll(".font-option");
var fontNames = {
  tajawal: "Tajawal",
  cairo: "Cairo",
  alexandria: "Alexandria"
};

function setFont(font) {
  html.style.setProperty("--font", fontNames[font] + ", sans-serif");

  fontButtons.forEach(function (button) {
    if (button.getAttribute("data-font") === font) {
      button.classList.add("active");
      button.setAttribute("aria-checked", "true");
    } else {
      button.classList.remove("active");
      button.setAttribute("aria-checked", "false");
    }
  });
}

fontButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var font = button.getAttribute("data-font");

    setFont(font);
    localStorage.setItem("font", font);
  });
});

setFont(localStorage.getItem("font") || "tajawal");
/* end Fonts */


/* start Colors */
// Every row: primary, secondary, accent
var colors = [
  ["#6366f1", "#8b5cf6", "#ec4899"],
  ["#ec4899", "#f43f5e", "#f97316"],
  ["#10b981", "#14b8a6", "#06b6d4"],
  ["#3b82f6", "#06b6d4", "#6366f1"],
  ["#f97316", "#f59e0b", "#ef4444"],
  ["#ef4444", "#f43f5e", "#ec4899"],
  ["#f59e0b", "#eab308", "#f97316"],
  ["#8b5cf6", "#a855f7", "#d946ef"]
];

var colorsGrid = document.getElementById("theme-colors-grid");

function setColor(index) {
  html.style.setProperty("--primary", colors[index][0]);
  html.style.setProperty("--secondary", colors[index][1]);
  html.style.setProperty("--accent", colors[index][2]);

  var colorButtons = colorsGrid.children;

  for (var i = 0; i < colorButtons.length; i++) {
    if (i === index) {
      colorButtons[i].classList.add("active");
    } else {
      colorButtons[i].classList.remove("active");
    }
  }
}

// Create a circle button for every color
colors.forEach(function (color, index) {
  var button = document.createElement("button");

  button.type = "button";
  button.className = "color-option rounded-circle";
  button.style.background = "linear-gradient(135deg, " + color[0] + ", " + color[1] + ")";
  button.setAttribute("aria-label", "لون " + (index + 1));

  button.addEventListener("click", function () {
    setColor(index);
    localStorage.setItem("color", index);
  });

  colorsGrid.appendChild(button);
});

setColor(Number(localStorage.getItem("color")) || 0);

// Reset font and color
document.getElementById("reset-settings").addEventListener("click", function () {
  localStorage.removeItem("font");
  localStorage.removeItem("color");

  setFont("tajawal");
  setColor(0);
});
/* end Colors */


/* start Testimonials slider */
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var dotsBox = document.getElementById("carousel-dots");
var currentIndex = 0;

// Last position the slider can move to
function getMaxIndex() {
  var cardsOnScreen = Math.round(carousel.offsetWidth / cards[0].offsetWidth);

  return cards.length - cardsOnScreen;
}

function showSlide(index) {
  var max = getMaxIndex();

  if (index > max) {
    index = 0;
  }

  if (index < 0) {
    index = max;
  }

  currentIndex = index;
  carousel.style.transform = "translateX(" + index * cards[0].offsetWidth + "px)";

  var dots = dotsBox.children;

  for (var i = 0; i < dots.length; i++) {
    if (i === index) {
      dots[i].classList.add("active");
    } else {
      dots[i].classList.remove("active");
    }
  }
}

function createDot(index) {
  var dot = document.createElement("button");

  dot.type = "button";
  dot.className = "carousel-dot p-0 border-0 rounded-circle";
  dot.setAttribute("aria-label", "التوصية " + (index + 1));

  dot.addEventListener("click", function () {
    showSlide(index);
  });

  dotsBox.appendChild(dot);
}

function createDots() {
  dotsBox.innerHTML = "";

  for (var i = 0; i <= getMaxIndex(); i++) {
    createDot(i);
  }

  showSlide(Math.min(currentIndex, getMaxIndex()));
}

document.getElementById("next-testimonial").addEventListener("click", function () {
  showSlide(currentIndex + 1);
});

document.getElementById("prev-testimonial").addEventListener("click", function () {
  showSlide(currentIndex - 1);
});

// Count the dots again when the screen size changes
window.addEventListener("resize", createDots);
createDots();
/* end Testimonials slider */


/* start Show experience on scroll */
var revealItems = document.querySelectorAll("#experience .text-center.mb-5, #experience .timeline-item, #experience .row > div");

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.2 });

revealItems.forEach(function (item) {
  item.classList.add("reveal");
  observer.observe(item);
});
/* end Show experience on scroll */


/* start Form dropdown lists */
var selects = document.querySelectorAll(".custom-select");

selects.forEach(function (select) {
  var button = select.querySelector(".select-button");
  var input = select.querySelector("input");
  var options = select.querySelectorAll(".dropdown-item");

  options.forEach(function (option) {
    option.addEventListener("click", function () {
      // Show the choice and save its value
      button.querySelector("span").textContent = option.textContent;
      button.classList.add("selected");
      input.value = option.getAttribute("data-value");

      options.forEach(function (item) {
        item.classList.remove("active");
      });

      option.classList.add("active");
    });
  });
});
/* end Form dropdown lists */