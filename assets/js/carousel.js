/**
 * Hero Carousel — CHONG RO
 * Minimal, dependency-free, auto-advancing carousel for the home hero.
 */
(function () {
  var carousel = document.getElementById("heroCarousel");
  if (!carousel) return;

  var slides = carousel.querySelectorAll(".slide");
  var total = slides.length;
  var current = 0;
  var timer = null;
  var INTERVAL = 5500; // ms between auto-advances

  // Build dots
  var dotsContainer = document.getElementById("cDots");
  if (dotsContainer) {
    for (var i = 0; i < total; i++) {
      (function (idx) {
        var dot = document.createElement("button");
        dot.setAttribute("aria-label", "Go to slide " + (idx + 1));
        if (idx === 0) dot.classList.add("is-active");
        dot.addEventListener("click", function () { goTo(idx); resetTimer(); });
        dotsContainer.appendChild(dot);
      })(i);
    }
  }

  var counterEl = document.querySelector(".carousel-controls .counter .current");
  var prevBtn = document.getElementById("cPrev");
  var nextBtn = document.getElementById("cNext");
  if (prevBtn) prevBtn.addEventListener("click", function () { back(); resetTimer(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { advance(); resetTimer(); });

  function update() {
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.toggle("is-active", i === current);
    }
    if (counterEl) counterEl.textContent = String(current + 1).padStart(2, "0");
    if (dotsContainer) {
      var dots = dotsContainer.querySelectorAll("button");
      for (var d = 0; d < dots.length; d++) {
        dots[d].classList.toggle("is-active", d === current);
      }
    }
  }

  function goTo(idx) { current = idx; update(); }
  function advance() { current = (current + 1) % total; update(); }
  function back()    { current = (current - 1 + total) % total; update(); }

  function startTimer() { timer = setInterval(advance, INTERVAL); }
  function resetTimer() { clearInterval(timer); startTimer(); }

  // Pause on hover
  carousel.parentElement.addEventListener("mouseenter", function () { clearInterval(timer); });
  carousel.parentElement.addEventListener("mouseleave", startTimer);

  // Keyboard
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { back(); resetTimer(); }
    if (e.key === "ArrowRight") { advance(); resetTimer(); }
  });

  // Swipe (touch)
  var touchX = null;
  carousel.parentElement.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  carousel.parentElement.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) { dx < 0 ? advance() : back(); resetTimer(); }
    touchX = null;
  }, { passive: true });

  update();
  startTimer();
})();
