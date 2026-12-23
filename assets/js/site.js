/* Creedmore Communicate site script.
   On the live site (creedmore.nz or a github.io address) links stay as clean folder
   addresses like /Services/. Anywhere else (opening the files straight from a folder,
   or a preview) folder links get "index.html" added so they still open. */
(function () {
  var host = location.hostname;
  var live = /(^|\.)creedmore\.nz$/.test(host) || /\.github\.io$/.test(host) || host === 'localhost' || host === '127.0.0.1';
  if (live) return;
  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href');
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue;
    var parts = href.split('#');
    var path = parts[0];
    if (path === '' || path === '.' || path === '..') path += '/';
    if (/\/$/.test(path)) {
      links[i].setAttribute('href', path + 'index.html' + (parts.length > 1 ? '#' + parts[1] : ''));
    }
  }
})();
