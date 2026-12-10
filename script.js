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
    overLink = !!e.target.closest("a, button, summary");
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

// ---------- the tilted wall of tiles behind the hero and the closing section ----------
var tileWords = [
  ["Python", "pandas · numpy"], ["SQL", "PostgreSQL"], ["FastAPI", "REST"], ["React", "TypeScript"],
  ["Django", "HTMX"], ["pytest", "67 tests"], ["GraphQL", "AniList"], ["Git", "pull requests"],
  ["CI/CD", "GitHub Actions"], ["JWT", "auth"], ["Postman", "API testing"], ["Linux", "Bash"],
  ["Vercel", "deploy"], ["Render", "deploy"], ["Neon", "Postgres"], ["C++", "B+ trees"]
];
var tileColours = [
  ["#3f8f4e", "#1d3a24"], ["#a3243b", "#3d0f1a"], ["#2d4fb3", "#121e45"], ["#7a2f9e", "#2a1038"],
  ["#d9a441", "#5c3d10"], ["#ff6b57", "#5a1a14"], ["#1f6fb5", "#0b2f52"], ["#c2453a", "#3f1410"]
];
["wallGrid", "wallGrid2"].forEach(function (id) {
  var grid = document.getElementById(id);
  if (!grid) return;
  var html = "";
  for (var i = 0; i < 48; i++) {
    var word = tileWords[(i * 7) % tileWords.length];
    var colour = tileColours[(i * 3 + Math.floor(i / 8)) % tileColours.length];
    html += '<div class="tile" style="--t1:' + colour[0] + ';--t2:' + colour[1] + '">' + word[0] + '<small>' + word[1] + '</small></div>';
  }
  grid.innerHTML = html;
});

// ---------- the project player in the hero ----------
var projects = [
  { title: "Cooky", sub: "Kitchen inventory & recipe recommender", letter: "C", label: "Full-stack · Live",
    stack: "FastAPI · React · TypeScript · PostgreSQL", url: "https://cooky-beta.vercel.app",
    colours: ["#3f8f4e", "#d9a441", "#1d3a24"] },
  { title: "CurtainCall", sub: "Film, series & anime tracker", letter: "C", label: "Full-stack · Live",
    stack: "Django · HTMX · PostgreSQL · GraphQL", url: "https://curtaincall-ybpj.onrender.com",
    colours: ["#a3243b", "#e0a43a", "#3d0f1a"] },
  { title: "B+ Tree Compression", sub: "M.Sc. project, OVGU Magdeburg", letter: "B+", label: "Research",
    stack: "C++ · Delta · RLE · LZ4", url: "#projects",
    colours: ["#2d4fb3", "#7b5cff", "#121e45"] },
  { title: "OTT Platform Analysis", sub: "IBM Hack Challenge", letter: "O", label: "Analytics",
    stack: "JavaScript · HTML/CSS · Dashboards", url: "#projects",
    colours: ["#7a2f9e", "#ff3d81", "#2a1038"] }
];

var hero = document.getElementById("hero");
var player = document.getElementById("player");
var fill = document.getElementById("playerFill");
var current = 0;
var progress = 0;           // 0..1 through the current project
var playing = !reduceMotion;
var heroVisible = true;
var SHOW_FOR = 5500;        // ms per project
var lastTime = 0;

if (!playing) player.classList.add("paused");

function showProject(index) {
  current = (index + projects.length) % projects.length;
  var p = projects[current];
  progress = 0;
  hero.style.setProperty("--c1", p.colours[0]);
  hero.style.setProperty("--c2", p.colours[1]);
  hero.style.setProperty("--c3", p.colours[2]);
  player.classList.add("swap");
  setTimeout(function () {
    document.getElementById("playerTitle").textContent = p.title;
    document.getElementById("playerSub").textContent = p.sub;
    document.getElementById("artLetter").textContent = p.letter;
    document.getElementById("artLabel").textContent = p.label;
    document.getElementById("playerStack").textContent = p.stack;
    var link = document.getElementById("playerLink");
    link.href = p.url;
    if (p.url.charAt(0) === "#") link.removeAttribute("target"); else link.setAttribute("target", "_blank");
    player.classList.remove("swap");
  }, 300);
}

function tick(time) {
  var step = lastTime ? time - lastTime : 0;
  lastTime = time;
  if (playing && heroVisible && !document.hidden) {
    progress += step / SHOW_FOR;
    if (progress >= 1) showProject(current + 1);
  }
  fill.style.width = (progress * 100).toFixed(2) + "%";
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

document.getElementById("nextBtn").addEventListener("click", function () { showProject(current + 1); });
document.getElementById("prevBtn").addEventListener("click", function () { showProject(current - 1); });
document.getElementById("playBtn").addEventListener("click", function () {
  playing = !playing;
  player.classList.toggle("paused", !playing);
  this.setAttribute("aria-label", playing ? "Pause" : "Play");
});

// ---------- the "lyrics" in About: words light up one by one ----------
var karaoke = document.getElementById("karaoke");
var lines = karaoke.querySelectorAll(".kl");
var words = [];
lines.forEach(function (line, lineIndex) {
  var parts = line.textContent.trim().split(" ");
  line.innerHTML = "";
  parts.forEach(function (w, i) {
    var span = document.createElement("span");
    span.className = "kw";
    span.innerHTML = w + "<i aria-hidden=\"true\">" + w + "</i>";
    line.appendChild(span);
    if (i < parts.length - 1) line.appendChild(document.createTextNode(" "));
    words.push({ el: span, line: lineIndex });
  });
});

var wordIndex = 0;
var karaokeTimer = null;
function singNextWord() {
  if (wordIndex >= words.length) {
    // pause on the full verse, then start over
    karaokeTimer = setTimeout(function () {
      words.forEach(function (w) { w.el.classList.remove("lit"); });
      lines.forEach(function (l) { l.classList.remove("done"); });
      wordIndex = 0;
      singNextWord();
    }, 2600);
    return;
  }
  var word = words[wordIndex];
  if (wordIndex > 0 && words[wordIndex - 1].line !== word.line) {
    lines[words[wordIndex - 1].line].classList.add("done");
  }
  word.el.classList.add("lit");
  wordIndex++;
  var pause = (wordIndex < words.length && words[wordIndex].line !== word.line) ? 700 : 300;
  karaokeTimer = setTimeout(singNextWord, pause);
}

if (reduceMotion) {
  words.forEach(function (w) { w.el.classList.add("lit"); });
}

// ---------- watch what's on screen: reveal, karaoke start/stop, player pause ----------
if ("IntersectionObserver" in window) {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (reduceMotion) el.classList.add("is-in"); else revealObserver.observe(el);
  });

  new IntersectionObserver(function (entries) {
    heroVisible = entries[0].isIntersecting;
  }).observe(hero);

  if (!reduceMotion) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !karaokeTimer) {
        singNextWord();
      } else if (!entries[0].isIntersecting && karaokeTimer) {
        clearTimeout(karaokeTimer);
        karaokeTimer = null;
      }
    }, { threshold: 0.4 }).observe(karaoke);
  }
} else {
  document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  words.forEach(function (w) { w.el.classList.add("lit"); });
}

// ---------- nav turns into a glass pill after scrolling ----------
var nav = document.getElementById("nav");
window.addEventListener("scroll", function () {
  nav.classList.toggle("is-scrolled", window.scrollY > 40);
}, { passive: true });
