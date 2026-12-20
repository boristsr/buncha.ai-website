// buncha.ai site — reveal-on-scroll + video autoplay when scrolled into view
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- reveal sections as they enter the viewport ---
  var revealTargets = document.querySelectorAll(
    ".section, .hero-actions, .term, .video-figure"
  );
  if (!reduced && "IntersectionObserver" in window) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach(function (el) {
      revealObs.observe(el);
    });
  }

  // --- autoplay the demo video as it scrolls into view, pause when it leaves ---
  var video = document.querySelector("video[data-autoplay]");
  if (video && "IntersectionObserver" in window) {
    var vidObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            video.play().catch(function () {
              /* autoplay blocked (e.g. no user gesture + strict policy): controls still work */
            });
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.4 }
    );
    vidObs.observe(video);
  }
})();