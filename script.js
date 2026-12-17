(function () {
  var btn = document.getElementById('copy');
  var out = document.getElementById('copied');
  var emailEl = document.getElementById('email');
  function selectEmail() {
    var r = document.createRange(); r.selectNodeContents(emailEl);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  btn.addEventListener('click', function () {
    var text = emailEl.textContent.trim();
    function fallback() { selectEmail(); out.textContent = 'Email selected. Press Ctrl+C or Cmd+C to copy it.'; }
    try {
      navigator.clipboard.writeText(text).then(function () { out.textContent = 'Email copied.'; }, fallback);
    } catch (e) { fallback(); }
  });

  var menu = document.getElementById('menu');
  menu.addEventListener('click', function (e) { if (e.target.closest('.menu-list a')) menu.open = false; });
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu.open = false; });
})();
