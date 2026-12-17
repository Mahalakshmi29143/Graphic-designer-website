const intro = document.getElementById('intro');

function enterPortfolio() {
  intro.classList.add('exit');
  document.body.classList.add('entered');
  setTimeout(() => {
    intro.style.display = 'none';
  }, 1050);
}

document.getElementById('enterButton').addEventListener('click', (e) => {
  e.stopPropagation();
  enterPortfolio();
});

document.getElementById('enterName').addEventListener('click', (e) => {
  e.stopPropagation();
  enterPortfolio();
});

intro.addEventListener('click', (e) => {
  if (e.target.closest('.service-pills button')) return;
  enterPortfolio();
});

intro.querySelector('.intro-art').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    enterPortfolio();
  }
});

const pills = document.querySelectorAll('.service-pills button');
pills.forEach((p) => {
  p.addEventListener('click', (e) => {
    e.stopPropagation();
    const toast = document.getElementById('toast');
    toast.textContent = p.dataset.service + ' — explore this service below';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
    enterPortfolio();
    setTimeout(() => {
      document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    }, 1000);
  });
});

const cards = [...document.querySelectorAll('.service-card')];
let active = 1;

function updateCarousel() {
  cards.forEach((card, i) => {
    const offset = (i - active + cards.length) % cards.length;
    card.style.transform =
      offset === 0
        ? 'translateX(0) rotateY(0) scale(1)'
        : offset === 1
          ? 'translateX(100%) rotateY(-27deg) scale(.78)'
          : offset === cards.length - 1
            ? 'translateX(-100%) rotateY(27deg) scale(.78)'
            : 'translateX(190%) rotateY(-30deg) scale(.68)';
    card.style.opacity =
      offset === 0 ? '1' : offset === 1 || offset === cards.length - 1 ? '.62' : '0';
    card.style.zIndex = offset === 0 ? '3' : '1';
    card.style.width = offset === 0 ? '39%' : '34%';
  });

  document.getElementById('slideCount').textContent = String(active + 1).padStart(2, '0');
  document.getElementById('progressBar').style.width = ((active + 1) / cards.length * 100) + '%';
}

document.querySelector('.carousel-arrow.prev').addEventListener('click', () => {
  active = (active - 1 + cards.length) % cards.length;
  updateCarousel();
});

document.querySelector('.carousel-arrow.next').addEventListener('click', () => {
  active = (active + 1) % cards.length;
  updateCarousel();
});

let startX = 0;
document.getElementById('serviceCarousel').addEventListener(
  'touchstart',
  (e) => {
    startX = e.touches[0].clientX;
  },
  { passive: true },
);
document.getElementById('serviceCarousel').addEventListener(
  'touchend',
  (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      active = (active + (dx < 0 ? 1 : -1) + cards.length) % cards.length;
      updateCarousel();
    }
  },
  { passive: true },
);

const menu = document.querySelector('.menu-toggle');
menu?.addEventListener('click', () => {
  const nav = document.querySelector('.site-header nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.position = 'absolute';
  nav.style.top = '65px';
  nav.style.left = '0';
  nav.style.right = '0';
  nav.style.padding = '22px';
  nav.style.background = '#111';
  nav.style.flexDirection = 'column';
});

// Direct section links should open the portfolio past the cover.
if (window.location.hash) {
  enterPortfolio();
}
