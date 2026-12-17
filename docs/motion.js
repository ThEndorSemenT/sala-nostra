// Scroll and ambient motion for the landing page. Shared by index.html and pt.html.
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var root = document.documentElement;
  root.classList.add("motion");

  // Thin progress bar along the top as you scroll
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  var ticking = false;
  function progress() {
    var max = root.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
    ticking = false;
  }
  addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(progress); }
  }, { passive: true });

  // Reveal blocks as they scroll into view; siblings arrive one after another
  var groups = [
    ".hero .wrap > div", ".section-head", ".feature", ".spot .wrap > div",
    ".faq details", ".plan", ".cap"
  ];
  var targets = [];
  groups.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentNode.children, function (s) { return s.matches(selector); });
      el.style.setProperty("--delay", (siblings.indexOf(el) % 3) * 0.12 + "s");
      el.classList.add("reveal");
      targets.push(el);
    });
  });
  document.querySelectorAll(".room, .visual").forEach(function (el) { targets.push(el); });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      if (entry.target.classList.contains("room")) countVotes(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(function (el) { observer.observe(el); });

  // Hero: votes count up while the bars fill
  function countVotes(room) {
    room.querySelectorAll(".bar b").forEach(function (b) {
      var end = parseInt(b.textContent, 10), n = 0;
      b.textContent = "0";
      var timer = setInterval(function () {
        b.textContent = String(++n);
        if (n >= end) clearInterval(timer);
      }, 1400 / end);
    });
  }

  // Hero: the speaker moves around the room
  var tiles = document.querySelectorAll(".room .tile");
  var order = [0, 4, 1, 5, 2, 3], step = 0;
  setInterval(function () {
    tiles.forEach(function (t) { t.classList.remove("speaking"); });
    step = (step + 1) % order.length;
    tiles[order[step]].classList.add("speaking");
  }, 2400);

  // Topic prompt: cycle through example topics
  var prompt = document.querySelector(".prompt[data-words]");
  if (prompt) {
    var word = prompt.querySelector("span");
    var words = prompt.getAttribute("data-words").split(","), w = 0;
    setInterval(function () {
      word.classList.add("out");
      setTimeout(function () {
        w = (w + 1) % words.length;
        word.textContent = words[w];
        word.classList.remove("out");
        word.classList.add("enter");
        void word.offsetWidth;
        word.classList.remove("enter");
      }, 350);
    }, 2200);
  }
})();
