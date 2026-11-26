// StatNusa — main.js
// Hash router: every page is a link, every link is a page. Routes:
//   #/            Beranda (dashboard)
//   #/population  Penduduk
//   #/economy     Ekonomi
//   #/regions     Daerah
//   #/people      Manusia
//   #/sources     Sumber & metode
// Unknown hashes fall back to the dashboard.

import { viewOverview, viewPopulation, viewEconomy, viewRegions, viewPeople, viewSources } from './views.js';

const ROUTES = {
  '/': { view: viewOverview, title: 'Beranda' },
  '/population': { view: viewPopulation, title: 'Penduduk' },
  '/economy': { view: viewEconomy, title: 'Ekonomi' },
  '/regions': { view: viewRegions, title: 'Daerah' },
  '/people': { view: viewPeople, title: 'Manusia' },
  '/sources': { view: viewSources, title: 'Sumber & metode' },
};

const app = document.getElementById('app');

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  const { view, title } = ROUTES[route];
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
    if (a.getAttribute('href') === '#' + route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  app.innerHTML = '';
  view(app);
  document.title = `StatNusa — ${title} · Indonesia dalam Angka`;
  // Move keyboard focus to the new page's heading so screen-reader and
  // keyboard users land on the content they just navigated to.
  const h1 = app.querySelector('h1');
  if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
