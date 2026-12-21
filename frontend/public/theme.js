// Runs before paint: applies the saved theme (localStorage 'theme'). Light is the default. The OS setting is not used.
// Wires #theme-toggle. Listen for the "adm:look" event (detail.theme) to redraw canvases or charts.
// ADM UI Kit v3.1.1. Load it in <head> without defer, so the theme is set before the first paint.
(function () {
  var root = document.documentElement;
  var COLOR = { light: '#F4F1E8', dark: '#0C1826' };

  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  root.dataset.theme = load('theme') === 'dark' ? 'dark' : 'light';

  function emit() { document.dispatchEvent(new CustomEvent('adm:look', { detail: { theme: root.dataset.theme } })); }

  // CSS shows the right icon and text from data-theme. This keeps the accessible name and the browser bar colour in step.
  function sync() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLOR[root.dataset.theme]);
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  }

  function setTheme(t) {
    save('theme', t);
    root.dataset.theme = t;
    sync();
    emit();
  }

  window.ADM = { setTheme: setTheme, theme: function () { return root.dataset.theme; } };

  sync();
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', function () { setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); });
    sync();
  });
})();
