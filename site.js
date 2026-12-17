// Clinic hours in Ulaanbaatar (UTC+8, no summer time): 09:00-22:00 every day, extra charge from 19:00.
(function () {
  var now = document.querySelector('.now');
  var tick = document.querySelector('.tick');

  function update() {
    var d = new Date(Date.now() + 8 * 3600000);
    var h = d.getUTCHours() + d.getUTCMinutes() / 60;
    var open = h >= 9 && h < 22;
    if (now) now.textContent = !open ? now.dataset.closed : h >= 19 ? now.dataset.late : now.dataset.open;
    if (tick) {
      tick.hidden = !open;
      if (open) {
        var parts = tick.parentNode.querySelectorAll('div');
        var first = parts[0].offsetWidth, second = parts[1].offsetWidth;
        tick.style.left = (h < 19 ? (h - 9) / 10 * first : first + (h - 19) / 3 * second) + 'px';
      }
    }
  }
  update();
  setInterval(update, 60000);
  addEventListener('resize', update);

  if (!('IntersectionObserver' in window)) return;

  // Call button on phones: shown once the opening and before the footer number.
  var bar = document.querySelector('.bar');
  if (bar) {
    var seen = new Set();
    var watch = new IntersectionObserver(function (list) {
      list.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
      bar.classList.toggle('on', seen.size === 0);
    });
    document.querySelectorAll('.hero .btn, footer .big').forEach(function (el) { watch.observe(el); });
  }

  // Draw the walking route when the map comes into view.
  var map = document.querySelector('.map');
  if (map) {
    map.classList.add('wait');
    new IntersectionObserver(function (list, self) {
      if (list.some(function (e) { return e.isIntersecting; })) { map.classList.remove('wait'); self.disconnect(); }
    }, { threshold: 0.35 }).observe(map);
  }
})();
