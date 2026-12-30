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
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", theme === "dark");
  }
}

// Use the saved theme, or dark for the first visit
setTheme(localStorage.getItem("theme") || "dark");

if (themeButton) {
  themeButton.addEventListener("click", function () {
    var theme = html.classList.contains("dark") ? "light" : "dark";
    setTheme(theme);
    localStorage.setItem("theme", theme);
  });
}
/* end Dark and light mode */


/* start Scroll to top and active link */
var topButton = document.getElementById("scroll-to-top");
var navLinks = document.querySelectorAll(".nav-links a");

function handleScroll() {
  // Show the button after scrolling down
  if (topButton) {
    if (window.scrollY >= 400) {
      topButton.classList.add("show");
    } else {
      topButton.classList.remove("show");
    }
  }

  // Find the section that is on the screen now
  var currentId = "#hero-section";

  for (var i = 0; i < navLinks.length; i++) {
    var id = navLinks[i].getAttribute("href");
    if (!id || id.charAt(0) !== "#") continue;

    var section = document.querySelector(id);
    if (!section) continue;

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

if (topButton) {
  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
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
  if (!sidebar || !settingsButton) return;
  sidebar.classList.add("open");
  settingsButton.classList.add("open");
  sidebar.setAttribute("aria-hidden", "false");
  settingsButton.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  if (!sidebar || !settingsButton) return;
  sidebar.classList.remove("open");
  settingsButton.classList.remove("open");
  sidebar.setAttribute("aria-hidden", "true");
  settingsButton.setAttribute("aria-expanded", "false");
}

if (settingsButton) {
  settingsButton.addEventListener("click", function () {
    if (sidebar && sidebar.classList.contains("open")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });
}

if (closeButton) {
  closeButton.addEventListener("click", closeSidebar);
}

// Close the sidebar when clicking outside it
document.addEventListener("click", function (event) {
  if (!sidebar || !settingsButton) return;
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
  html.style.setProperty("--font", (fontNames[font] || "Tajawal") + ", sans-serif");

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
  var palette = colors[index] || colors[0];
  html.style.setProperty("--primary", palette[0]);
  html.style.setProperty("--secondary", palette[1]);
  html.style.setProperty("--accent", palette[2]);

  if (!colorsGrid) return;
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
if (colorsGrid) {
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
}

setColor(Number(localStorage.getItem("color")) || 0);

// Reset font and color
var resetButton = document.getElementById("reset-settings");
if (resetButton) {
  resetButton.addEventListener("click", function () {
    localStorage.removeItem("font");
    localStorage.removeItem("color");

    setFont("tajawal");
    setColor(0);
  });
}
/* end Colors */


/* start Testimonials slider (Pure CSS Flexbox + JS) */
(function () {
  var slider = document.querySelector("#testimonials .slider");
  var carousel = document.getElementById("testimonials-carousel");
  var cards = carousel ? Array.from(carousel.querySelectorAll(".testimonial-card")) : [];
  var dotsBox = document.getElementById("carousel-dots");
  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");

  if (!slider || !carousel || !cards.length || !dotsBox) return;

  var currentIndex = 0;

  function getPerView() {
    var value = parseInt(getComputedStyle(slider).getPropertyValue("--per-view"), 10);
    return Number.isNaN(value) || value < 1 ? 1 : value;
  }

  function getGap() {
    var value = parseFloat(getComputedStyle(slider).getPropertyValue("--gap"));
    return Number.isNaN(value) ? 0 : value;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - getPerView());
  }

  function showSlide(index) {
    var max = getMaxIndex();
    if (index > max) index = 0;
    if (index < 0) index = max;

    currentIndex = index;

    var cardWidth = cards[0].getBoundingClientRect().width;
    var step = cardWidth + getGap();
    var isRtl = getComputedStyle(document.documentElement).direction === "rtl";
    var shift = currentIndex * step;

    carousel.style.transform = "translateX(" + (isRtl ? shift : -shift) + "px)";

    Array.from(dotsBox.children).forEach(function (dot, i) {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function createDots() {
    var max = getMaxIndex();
    if (currentIndex > max) currentIndex = max;

    dotsBox.innerHTML = "";
    for (var i = 0; i <= max; i++) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot" + (i === currentIndex ? " active" : "");
      dot.setAttribute("aria-label", "التوصية " + (i + 1));

      (function (idx) {
        dot.addEventListener("click", function () {
          showSlide(idx);
        });
      })(i);

      dotsBox.appendChild(dot);
    }

    showSlide(currentIndex);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      showSlide(currentIndex + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      showSlide(currentIndex - 1);
    });
  }

  // Count the dots again when the screen size changes
  window.addEventListener("resize", createDots);
  createDots();
})();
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
      if (button) {
        var label = button.querySelector("span");
        if (label) label.textContent = option.textContent;
        button.classList.add("selected");
      }
      if (input) {
        input.value = option.getAttribute("data-value");
      }

      options.forEach(function (item) {
        item.classList.remove("active");
      });

      option.classList.add("active");
    });
  });
});
/* end Form dropdown lists */