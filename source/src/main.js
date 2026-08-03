import './styles.css';

const chapters = [...document.querySelectorAll('.chapter')];
const indexLabel = document.querySelector('.rail-index');
const railMarker = document.querySelector('.rail-line i');
document.querySelector('#year').textContent = new Date().getFullYear();

let world = { update() {} };
const canvas = document.querySelector('#world');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function startWorld() {
  const { initWorld } = await import('./components/heroScene.js');
  world = initWorld(canvas);
  updateScroll();
}
startWorld();

function setActive(index) {
  document.body.classList.toggle('intro-active', index === 0);
  chapters.forEach((chapter, i) => chapter.classList.toggle('active', i === index));
  indexLabel.textContent = String(index + 1).padStart(2, '0');
  if (railMarker) railMarker.style.transform = `translateY(${index * 100}%)`;
}

const observer = new IntersectionObserver((entries) => {
  let strongest = null;
  for (const entry of entries) {
    if (entry.isIntersecting && (!strongest || entry.intersectionRatio > strongest.intersectionRatio)) strongest = entry;
  }
  if (strongest) setActive(Number(strongest.target.dataset.scene));
}, { threshold: [.3, .5, .7], rootMargin: '-12% 0px -12% 0px' });
chapters.forEach((chapter) => observer.observe(chapter));

function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  world.update(max > 0 ? scrollY / max : 0);
}
window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll, { passive: true });

if (reducedMotion) chapters.forEach((chapter) => chapter.classList.add('active'));
