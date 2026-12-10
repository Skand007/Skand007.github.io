// marks that JS is running, so the scroll reveal only hides things when it can show them again
document.documentElement.classList.add("js");

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
var page = document.body.getAttribute("data-page");   // "home" or "project"

// =====================================================================
// LANGUAGE (EN / DE)
// Every text on the page exists twice: class="en" and class="de".
// CSS hides the one that isn't active. The choice is remembered.
// =====================================================================
var lang = "en";
try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
var langListeners = [];   // functions to re-run when the language changes

function setLang(newLang) {
  lang = newLang;
  document.documentElement.classList.toggle("lang-de", lang === "de");
  document.documentElement.setAttribute("lang", lang);
  try { localStorage.setItem("lang", lang); } catch (e) {}
  langListeners.forEach(function (fn) { fn(); });
}
setLang(lang);

var langBtn = document.getElementById("langBtn");
if (langBtn) {
  langBtn.addEventListener("click", function () { setLang(lang === "en" ? "de" : "en"); });
}

// =====================================================================
// CUSTOM CURSOR: a dot on the pointer and a ring that trails it
// =====================================================================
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

// =====================================================================
// PROJECT DATA (used by the hero player and the case study pages)
// Screenshots: put them in images/projects/ as <id>-1.jpg, <id>-2.jpg ...
// The first one is also used on the project card and in the player.
// =====================================================================
var CASES = {
  cooky: {
    name: "Cooky",
    colours: ["#3f8f4e", "#d9a441", "#1d3a24"],
    letter: "C",
    shots: 6,
    live: "https://cooky-beta.vercel.app",
    code: "https://github.com/Skand007/Cooky",
    period: "Jul – Oct 2026",
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL (Neon)", "JWT", "Spoonacular API", "Gemini API", "pytest", "Vitest", "GitHub Actions", "Vercel"],
    en: {
      kicker: "Full-stack web app",
      label: "Full-stack · Live",
      tagline: "Kitchen inventory and recipe recommender that knows what's in my kitchen and what's about to expire.",
      role: "Solo: design, build, test, deploy",
      problem: "Food goes off because nobody remembers what's in the fridge, and recipe sites don't know what you actually have, what needs using up, or which diet you follow.",
      approach: [
        "Inventory with quantities, expiry dates and locations (fridge, freezer, shelf, room), picked from a catalogue with the option to add new items.",
        "Recipes from the Spoonacular API plus my own, ranked by missing ingredients, expiring items and diet (vegetarian, eggetarian, Jain), with must-use items and time filters.",
        "A Gemini-powered kitchen assistant grounded in the live inventory, protected by per-visitor and daily rate limits.",
        "Shopping list, cooked-it history and a stats page.",
        "Public and read-only for visitors; only the owner can edit, secured with JWT authentication.",
        "FastAPI backend and React/TypeScript front end deployed on Vercel with a Neon PostgreSQL database; 67 automated tests (pytest, Vitest) run with linting in GitHub Actions."
      ],
      next: [
        "Notifications when items are about to expire",
        "Weekly meal planning that feeds the shopping list",
        "Usage analytics: what gets wasted most, and when"
      ]
    },
    de: {
      kicker: "Full-Stack-Web-App",
      label: "Full-Stack · Live",
      tagline: "Vorratsverwaltung und Rezeptempfehlungen, die wissen, was in meiner Küche ist und was bald abläuft.",
      role: "Allein: Konzept, Umsetzung, Tests, Deployment",
      problem: "Lebensmittel verderben, weil niemand weiß, was im Kühlschrank ist, und Rezeptseiten wissen nicht, was man tatsächlich hat, was weg muss oder welcher Ernährung man folgt.",
      approach: [
        "Vorräte mit Mengen, Ablaufdaten und Lagerorten (Kühlschrank, Gefrierfach, Regal, Raum), aus einem Katalog gewählt, mit der Möglichkeit, neue Artikel anzulegen.",
        "Rezepte aus der Spoonacular-API und eigene Rezepte, sortiert nach fehlenden Zutaten, bald ablaufenden Artikeln und Ernährung (vegetarisch, eggetarisch, Jain), mit Pflicht-Zutaten und Zeitfiltern.",
        "Ein Küchenassistent mit Gemini, der auf den aktuellen Bestand zugreift, geschützt durch Limits pro Besucher und pro Tag.",
        "Einkaufsliste, Kochverlauf und eine Statistikseite.",
        "Öffentlich und für Besucher schreibgeschützt; nur der Eigentümer kann bearbeiten, abgesichert mit JWT-Authentifizierung.",
        "FastAPI-Backend und React/TypeScript-Frontend auf Vercel mit einer Neon-PostgreSQL-Datenbank; 67 automatisierte Tests (pytest, Vitest) laufen mit Linting in GitHub Actions."
      ],
      next: [
        "Benachrichtigungen, wenn Artikel bald ablaufen",
        "Wöchentliche Essensplanung, die die Einkaufsliste füllt",
        "Auswertungen: was am häufigsten weggeworfen wird und wann"
      ]
    }
  },

  curtaincall: {
    name: "CurtainCall",
    colours: ["#a3243b", "#e0a43a", "#3d0f1a"],
    letter: "C",
    shots: 6,
    live: "https://curtaincall-ybpj.onrender.com",
    code: "https://github.com/Skand007/CurtainCall",
    period: "Mar – Jun 2026",
    stack: ["Django", "HTMX", "PostgreSQL (Neon)", "TMDB API", "AniList GraphQL API", "MyAnimeList API", "pytest", "GitHub Actions", "Render"],
    en: {
      kicker: "Data-driven web app",
      label: "Full-stack · Live",
      tagline: "One library for films, series and anime, with a public profile, stats and a careful CSV import.",
      role: "Solo: design, build, test, deploy",
      problem: "My watch history was split across different sites for films and anime. Moving it into one place means matching thousands of messy titles to the right entries without silently getting them wrong.",
      approach: [
        "Metadata from the TMDB, AniList and MyAnimeList APIs, cached in PostgreSQL.",
        "CSV import pipeline with a title-matching step (normalisation, year tolerance, fuzzy matching) that auto-matches clear cases and routes ambiguous ones to manual review.",
        "Public profile page with watchlist, reviews and stats; no public sign-up, so visitors land straight on the library.",
        "pytest tests, database constraints and data-quality checks run with linting in GitHub Actions against PostgreSQL.",
        "Deployed on Render with a Neon PostgreSQL database."
      ],
      next: [
        "Manual entry for titles the APIs don't cover",
        "Cross-source de-duplication of the same title",
        "More sources such as OMDb and TVmaze"
      ]
    },
    de: {
      kicker: "Datengetriebene Web-App",
      label: "Full-Stack · Live",
      tagline: "Eine Bibliothek für Filme, Serien und Anime, mit öffentlichem Profil, Statistiken und sorgfältigem CSV-Import.",
      role: "Allein: Konzept, Umsetzung, Tests, Deployment",
      problem: "Mein Verlauf war auf verschiedene Seiten für Filme und Anime verteilt. Ihn an einem Ort zusammenzuführen heißt, tausende unsaubere Titel den richtigen Einträgen zuzuordnen, ohne unbemerkt Fehler zu machen.",
      approach: [
        "Metadaten aus den APIs von TMDB, AniList und MyAnimeList, in PostgreSQL zwischengespeichert.",
        "CSV-Import-Pipeline mit Titelabgleich (Normalisierung, Jahrestoleranz, Fuzzy-Matching), die eindeutige Fälle automatisch zuordnet und unklare zur manuellen Prüfung weiterleitet.",
        "Öffentliche Profilseite mit Watchlist, Rezensionen und Statistiken; keine öffentliche Registrierung, Besucher landen direkt in der Bibliothek.",
        "pytest-Tests, Datenbank-Constraints und Datenqualitätsprüfungen laufen mit Linting in GitHub Actions gegen PostgreSQL.",
        "Auf Render deployt, mit einer Neon-PostgreSQL-Datenbank."
      ],
      next: [
        "Manuelle Eingabe für Titel, die die APIs nicht abdecken",
        "Quellenübergreifende Duplikaterkennung",
        "Weitere Quellen wie OMDb und TVmaze"
      ]
    }
  },

  ott: {
    name: "IBM Hack Challenge",
    colours: ["#7a2f9e", "#ff3d81", "#2a1038"],
    letter: "5th",
    shots: 4,
    live: "",
    code: "",
    period: "Feb – Aug 2021",
    stack: ["IBM Watson", "JavaScript", "HTML", "CSS", "Data pipelines", "Dashboards"],
    en: {
      kicker: "Data analysis · IBM Hack Challenge",
      label: "Analytics · 5th place",
      tagline: "A data-visualisation tool for streaming platforms, built solo for a team challenge, placing 5th in the region.",
      role: "Solo entry in a team challenge · 5th in the region",
      problem: "Make sense of tens of gigabytes of catalogue data from Netflix, Amazon Prime Video, HBO Max, Hulu and Peacock, and answer specific business questions set by the challenge.",
      approach: [
        "Built my own data-visualisation tool on top of IBM Watson.",
        "Data pipelines to clean and combine the datasets from five platforms.",
        "Interactive dashboards in HTML, CSS and JavaScript to explore the insights.",
        "Worked through the challenge's set problems and presented solutions from the data.",
        "Competed alone in a challenge designed for teams and placed 5th across the region."
      ],
      next: [
        "Rebuild the pipelines in Python with Pandas and a proper database",
        "Automate data refreshes instead of one-off loads",
        "Add tests and data-quality checks to the pipeline"
      ]
    },
    de: {
      kicker: "Datenanalyse · IBM Hack Challenge",
      label: "Analyse · 5. Platz",
      tagline: "Ein Visualisierungstool für Streaming-Plattformen, allein für eine Team-Challenge gebaut, 5. Platz in der Region.",
      role: "Allein in einer Team-Challenge · 5. Platz in der Region",
      problem: "Dutzende Gigabyte an Katalogdaten von Netflix, Amazon Prime Video, HBO Max, Hulu und Peacock verstehen und konkrete Fragestellungen der Challenge beantworten.",
      approach: [
        "Ein eigenes Datenvisualisierungstool auf Basis von IBM Watson gebaut.",
        "Datenpipelines, um die Datensätze der fünf Plattformen zu bereinigen und zusammenzuführen.",
        "Interaktive Dashboards in HTML, CSS und JavaScript, um die Erkenntnisse zu erkunden.",
        "Die gestellten Aufgaben bearbeitet und Lösungen aus den Daten präsentiert.",
        "Allein in einer Challenge für Teams angetreten und den 5. Platz in der Region erreicht."
      ],
      next: [
        "Die Pipelines in Python mit Pandas und einer richtigen Datenbank neu bauen",
        "Datenaktualisierung automatisieren statt einmaliger Ladevorgänge",
        "Tests und Datenqualitätsprüfungen für die Pipeline ergänzen"
      ]
    }
  }
};

// =====================================================================
// HOME PAGE
// =====================================================================
if (page === "home") {

  // ---------- the tilted wall of tiles behind the hero and the closing section ----------
  var tileWords = [
    ["Python", "pandas · numpy"], ["SQL", "PostgreSQL"], ["ETL", "pipelines"], ["pytest", "67 tests"],
    ["Dashboards", "analysis"], ["CI/CD", "GitHub Actions"], ["GraphQL", "AniList"], ["Git", "pull requests"],
    ["FastAPI", "REST"], ["React", "TypeScript"], ["Postman", "API testing"], ["Linux", "Bash"],
    ["SysML v2", "Cameo"], ["Django", "HTMX"], ["scikit-learn", "ML"], ["Data quality", "checks"]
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

  // ---------- rotating role in the headline (types, waits, deletes) ----------
  var ROLES = {
    en: ["Data Engineer", "Data Analyst", "QA Engineer"],
    de: ["Data Engineer", "Datenanalyst", "QA-Engineer"]
  };
  var roleText = document.getElementById("roleText");
  var roleIndex = 0, charIndex = ROLES.en[0].length, deleting = true, roleTimer = null;

  function typeRole() {
    var word = ROLES[lang][roleIndex % ROLES[lang].length];
    if (deleting) {
      charIndex--;
      if (charIndex <= 0) { deleting = false; roleIndex++; }
      roleTimer = setTimeout(typeRole, 45);
    } else {
      word = ROLES[lang][roleIndex % ROLES[lang].length];
      charIndex++;
      if (charIndex >= word.length) { deleting = true; roleTimer = setTimeout(typeRole, 2200); }
      else roleTimer = setTimeout(typeRole, 85);
    }
    roleText.textContent = word.slice(0, Math.max(charIndex, 0)) || "\u00a0";
  }
  if (reduceMotion) {
    roleText.textContent = ROLES[lang][0];
    setInterval(function () { roleIndex++; roleText.textContent = ROLES[lang][roleIndex % 3]; }, 3000);
  } else {
    roleTimer = setTimeout(typeRole, 2200);
  }
  langListeners.push(function () {
    // restart the current word in the new language
    var word = ROLES[lang][roleIndex % ROLES[lang].length];
    charIndex = word.length;
    roleText.textContent = word;
  });

  // ---------- the project player in the hero ----------
  var playerList = ["cooky", "curtaincall", "ott", "bplus"];
  var BPLUS = {
    name: "B+ Tree Compression", colours: ["#2d4fb3", "#7b5cff", "#121e45"], letter: "B+", shots: 0,
    stack: ["C++", "Delta", "RLE", "LZ4"],
    en: { label: "Research", tagline: "M.Sc. project, OVGU Magdeburg" },
    de: { label: "Forschung", tagline: "M.Sc.-Projekt, OVGU Magdeburg" }
  };
  var SUBS = {
    cooky: { en: "Kitchen inventory & recipe recommender", de: "Vorräte & Rezeptempfehlungen" },
    curtaincall: { en: "Film, series & anime tracker", de: "Tracker für Filme, Serien & Anime" },
    ott: { en: "Streaming data analysis · 5th place", de: "Streaming-Datenanalyse · 5. Platz" },
    bplus: { en: "M.Sc. project, OVGU Magdeburg", de: "M.Sc.-Projekt, OVGU Magdeburg" }
  };

  var hero = document.getElementById("hero");
  var player = document.getElementById("player");
  var fill = document.getElementById("playerFill");
  var artBox = document.getElementById("playerArt");
  var artImg = document.getElementById("artImg");
  var current = 0;
  var progress = 0;           // 0..1 through the current project
  var playing = !reduceMotion;
  var heroVisible = true;
  var SHOW_FOR = 5500;        // ms per project
  var lastTime = 0;

  if (!playing) player.classList.add("paused");

  function fillPlayer() {
    var id = playerList[current];
    var p = id === "bplus" ? BPLUS : CASES[id];
    document.getElementById("playerTitle").textContent = p.name;
    document.getElementById("playerSub").textContent = SUBS[id][lang];
    document.getElementById("artLetter").textContent = p.letter;
    document.getElementById("artLabel").textContent = p[lang].label;
    document.getElementById("playerStack").textContent = p.stack.slice(0, 4).join(" · ");
    document.getElementById("playerLink").href = id === "bplus" ? "#projects" : "project.html?p=" + id;
    // show the first screenshot if it exists
    artBox.classList.remove("has-img");
    if (p.shots > 0) {
      artImg.style.display = "";
      artImg.onload = function () { artBox.classList.add("has-img"); };
      artImg.onerror = function () { artImg.style.display = "none"; artBox.classList.remove("has-img"); };
      artImg.src = "images/projects/" + id + "-1.jpg";
    } else {
      artImg.style.display = "none";
    }
  }

  function showProject(index) {
    current = (index + playerList.length) % playerList.length;
    var id = playerList[current];
    var colours = (id === "bplus" ? BPLUS : CASES[id]).colours;
    progress = 0;
    hero.style.setProperty("--c1", colours[0]);
    hero.style.setProperty("--c2", colours[1]);
    hero.style.setProperty("--c3", colours[2]);
    player.classList.add("swap");
    setTimeout(function () {
      fillPlayer();
      player.classList.remove("swap");
    }, 300);
  }
  fillPlayer();
  langListeners.push(fillPlayer);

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

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
    }).observe(hero);
  }

  // ---------- the "lyrics" in About: words light up one by one ----------
  // there is one block per language; the hidden one never starts
  document.querySelectorAll(".karaoke").forEach(function (karaoke) {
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

    if (reduceMotion || !("IntersectionObserver" in window)) {
      words.forEach(function (w) { w.el.classList.add("lit"); });
      return;
    }

    var wordIndex = 0;
    var timer = null;
    function singNextWord() {
      if (wordIndex >= words.length) {
        // pause on the full verse, then start over
        timer = setTimeout(function () {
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
      timer = setTimeout(singNextWord, pause);
    }

    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !timer) {
        singNextWord();
      } else if (!entries[0].isIntersecting && timer) {
        clearTimeout(timer);
        timer = null;
      }
    }, { threshold: 0.4 }).observe(karaoke);
  });
}

// =====================================================================
// CASE STUDY PAGE (project.html?p=cooky)
// =====================================================================
if (page === "project") {
  var params = new URLSearchParams(window.location.search);
  var caseId = params.get("p");
  if (!CASES[caseId]) caseId = "cooky";
  var c = CASES[caseId];
  var caseIds = Object.keys(CASES);
  var nextId = caseIds[(caseIds.indexOf(caseId) + 1) % caseIds.length];

  var caseHero = document.getElementById("caseHero");
  caseHero.style.setProperty("--c1", c.colours[0]);
  caseHero.style.setProperty("--c2", c.colours[1]);

  // screenshots: try <id>-1.jpg ... <id>-N.jpg and keep the ones that exist
  var shotsBox = document.getElementById("caseShots");
  var shotsFound = 0, shotsChecked = 0;
  for (var i = 1; i <= c.shots; i++) {
    (function (n) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reveal";
      var img = document.createElement("img");
      img.src = "images/projects/" + caseId + "-" + n + ".jpg";
      img.alt = c.name + " screenshot " + n;
      img.loading = "lazy";
      img.onload = function () { shotsFound++; shotsChecked++; checkShots(); };
      img.onerror = function () { btn.remove(); shotsChecked++; checkShots(); };
      btn.appendChild(img);
      btn.addEventListener("click", function () { openLightbox(img.src, img.alt); });
      shotsBox.appendChild(btn);
    })(i);
  }
  function checkShots() {
    if (shotsChecked === c.shots && shotsFound === 0) document.getElementById("shotsEmpty").hidden = false;
  }
  if (c.shots === 0) document.getElementById("shotsEmpty").hidden = false;

  function listItems(items) {
    return items.map(function (t) { return "<li>" + t + "</li>"; }).join("");
  }

  function renderCase() {
    var t = c[lang];
    document.title = c.name + " | Skand Gupta";
    document.getElementById("caseKicker").textContent = t.kicker;
    document.getElementById("caseName").textContent = c.name;
    document.getElementById("caseTagline").textContent = t.tagline;
    document.getElementById("caseProblem").textContent = t.problem;
    document.getElementById("caseApproach").innerHTML = listItems(t.approach);
    document.getElementById("caseNext").innerHTML = listItems(t.next);
    document.getElementById("caseStack").innerHTML = c.stack.map(function (s) { return "<li><b>" + s + "</b></li>"; }).join("");

    var links = "";
    if (c.live) links += '<a class="btn btn-primary" href="' + c.live + '" target="_blank" rel="noopener">' + (lang === "de" ? "Live ansehen ↗" : "Open live site ↗") + "</a>";
    if (c.code) links += '<a class="btn" href="' + c.code + '" target="_blank" rel="noopener">' + (lang === "de" ? "Code auf GitHub ↗" : "Code on GitHub ↗") + "</a>";
    document.getElementById("caseLinks").innerHTML = links;

    var labels = lang === "de" ? ["Zeitraum", "Rolle", "Status"] : ["When", "Role", "Status"];
    var status = c.live ? "Live" : (lang === "de" ? "Abgeschlossen" : "Completed");
    document.getElementById("caseFacts").innerHTML =
      "<div><dt>" + labels[0] + "</dt><dd>" + c.period + "</dd></div>" +
      "<div><dt>" + labels[1] + "</dt><dd>" + t.role + "</dd></div>" +
      "<div><dt>" + labels[2] + "</dt><dd>" + status + "</dd></div>";

    var n = CASES[nextId];
    var nextBox = document.getElementById("nextProject");
    nextBox.style.setProperty("--n1", n.colours[0]);
    nextBox.innerHTML = '<a href="project.html?p=' + nextId + '"><span><small>' + (lang === "de" ? "Nächstes Projekt" : "Next project") +
      "</small><b>" + n.name + "</b></span><span>→</span></a>";
  }
  renderCase();
  langListeners.push(renderCase);

  // ---------- simple screenshot viewer ----------
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.hidden = false;
  }
  function closeLightbox() { lightbox.hidden = true; }
  lightbox.addEventListener("click", function (e) { if (e.target !== lightboxImg) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
}

// =====================================================================
// BOTH PAGES: scroll reveal and nav
// =====================================================================
var revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach(function (el) { revealObserver.observe(el); });
} else {
  revealItems.forEach(function (el) { el.classList.add("is-in"); });
}

var nav = document.getElementById("nav");
window.addEventListener("scroll", function () {
  nav.classList.toggle("is-scrolled", window.scrollY > 40);
}, { passive: true });
