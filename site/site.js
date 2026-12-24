// Shows one section at a time, chosen by the address: #about, #publications, #pre-prints, #news.
// Without JavaScript, every section is shown on one long page.
{
  const pages = [...document.querySelectorAll('main > section')];
  const links = [...document.querySelectorAll('header a[href^="#"]')];
  const gif = document.querySelector('#home img');

  const show = () => {
    const id = location.hash.slice(1);
    const page = pages.find(p => p.id === id) || pages[0];
    pages.forEach(p => p.classList.toggle('on', p === page));
    links.forEach(a => {
      if (a.hash === '#' + page.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const heading = page.querySelector('h2');
    document.title = (heading ? heading.textContent + ' – ' : '') + 'Adam Sapnik';
    scrollTo(0, 0);
  };

  // Play the home animation again each time the visitor comes back to it.
  const replay = () => {
    if (location.hash.slice(1) !== 'home') return;
    const src = gif.src;
    gif.src = '';
    gif.src = src;
  };

  // The up arrow appears once the visitor has scrolled most of a screen down.
  const toTop = document.querySelector('#to-top');
  const toggle = () => toTop.classList.toggle('on', scrollY > innerHeight * 0.75);
  toTop.addEventListener('click', () => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    document.querySelector('h1 a').focus({ preventScroll: true });
  });
  addEventListener('scroll', toggle, { passive: true });
  addEventListener('resize', toggle);

  addEventListener('hashchange', () => { show(); replay(); });
  show();
  toggle();
}
