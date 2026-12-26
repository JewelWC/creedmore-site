/* Creedmore Chats: topic buttons and click-to-play video. The pages read fine without it. */
(function () {
  // Topic buttons
  var bar = document.querySelector('.chips'), wall = document.querySelector('.wall');
  if (bar && wall) {
    bar.hidden = false;
    var tiles = [].slice.call(wall.querySelectorAll('.tile')), count = document.getElementById('chat-count');
    bar.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      var want = chip.getAttribute('data-show'), n = 0;
      [].forEach.call(bar.children, function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      tiles.forEach(function (t) { var on = !want || t.getAttribute('data-topic') === want; t.hidden = !on; if (on) n++; });
      wall.classList.toggle('filtered', !!want);
      count.textContent = n + ' posts shown';
    });
  }
  // YouTube: nothing loads from YouTube's player until someone presses play. YouTube refuses to
  // play inside a page opened straight from a folder, so there the link simply opens YouTube.
  var web = /(^|\.)creedmore\.nz$|\.github\.io$/.test(location.hostname);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-yt]');
    if (!a || !web || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&rel=0&playsinline=1';
    f.title = a.textContent.trim();
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    a.replaceWith(f);
    f.focus();
  });
})();
