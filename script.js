// marks that JS is running, so the scroll reveal only hides things when it can show them again
document.documentElement.classList.add("js");

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// ---------- custom cursor: a dot on the pointer and a ring that trails it ----------
var dot = document.getElementById("cursorDot");
var ring = document.getElementById("cursorRing");

if (dot && ring && hasMouse && !reduceMotion) {
  document.documentElement.classList.add("has-cursor");

  var mouseX = -100, mouseY = -100;   // where the pointer is
  var ringX = -100, ringY = -100;     // where the ring is (lags behind)
  var ringScale = 1, targetScale = 1;
  var visible = false, overLink = false, mouseDown = false;

  document.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) {
      visible = true;
      ringX = mouseX;
      ringY = mouseY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    }
    dot.style.transform = "translate3d(" + mouseX + "px," + mouseY + "px,0)";
  });

  document.addEventListener("mouseover", function (e) {
    overLink = !!e.target.closest("a, button");
    if (!mouseDown) targetScale = overLink ? 1.7 : 1;
    ring.classList.toggle("is-hover", overLink);
  });

  document.addEventListener("mousedown", function () {
    mouseDown = true;
    targetScale = 0.8;
  });

  document.addEventListener("mouseup", function () {
    mouseDown = false;
    targetScale = overLink ? 1.7 : 1;
  });

  document.documentElement.addEventListener("mouseleave", function () {
    visible = false;
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  function moveRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ringScale += (targetScale - ringScale) * 0.22;
    ring.style.transform = "translate3d(" + ringX + "px," + ringY + "px,0) scale(" + ringScale.toFixed(3) + ")";
    requestAnimationFrame(moveRing);
  }
  requestAnimationFrame(moveRing);
}

// ---------- glow inside cards that follows the mouse ----------
if (hasMouse) {
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var box = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - box.left) + "px");
      card.style.setProperty("--my", (e.clientY - box.top) + "px");
    });
  });
}

// ---------- nav gets more solid after scrolling ----------
var nav = document.getElementById("nav");
window.addEventListener("scroll", function () {
  nav.classList.toggle("is-scrolled", window.scrollY > 40);
}, { passive: true });

// ---------- fade sections in as they scroll into view ----------
var revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach(function (el) { observer.observe(el); });
} else {
  revealItems.forEach(function (el) { el.classList.add("is-in"); });
}
