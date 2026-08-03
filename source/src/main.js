import './styles.css';

const chapters = [...document.querySelectorAll('.chapter')];
const indexLabel = document.querySelector('.rail-index');
const railMarker = document.querySelector('.rail-line i');
const mobileStageLabel = document.querySelector('.mobile-stage-label');
const mobileStageCount = document.querySelector('.mobile-stage-count');
document.querySelector('#year').textContent = new Date().getFullYear();

const sceneNames = chapters.map((chapter, index) => {
  if (index === 0) return 'Product idea';
  const caseLabel = chapter.querySelector('.case-panel header span:last-child');
  if (caseLabel) return caseLabel.textContent.trim();
  const kicker = chapter.querySelector('.kicker');
  return kicker?.textContent.trim() || chapter.querySelector('h2')?.textContent.trim() || `Scene ${index + 1}`;
});

let world = { update() {} };
let activeIndex = -1;
const canvas = document.querySelector('#world');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function startWorld() {
  const { initWorld } = await import('./components/heroScene.js');
  world = initWorld(canvas);
  updateScroll();
}
startWorld();

function setActive(index) {
  if (index === activeIndex) return;
  activeIndex = index;
  document.body.classList.toggle('intro-active', index === 0);
  chapters.forEach((chapter, i) => chapter.classList.toggle('active', reducedMotion || i === index));
  indexLabel.textContent = String(index + 1).padStart(2, '0');
  if (railMarker) railMarker.style.transform = `translateY(${index * 100}%)`;
  if (mobileStageLabel) mobileStageLabel.textContent = sceneNames[index];
  if (mobileStageCount) mobileStageCount.textContent = `${String(index + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}`;
}

function getJourneyPosition() {
  const y = scrollY + innerHeight * 0.12;
  let index = 0;
  for (let i = 1; i < chapters.length; i += 1) {
    if (y >= chapters[i].offsetTop) index = i;
    else break;
  }
  const current = chapters[index];
  const nextTop = index < chapters.length - 1 ? chapters[index + 1].offsetTop : current.offsetTop + current.offsetHeight;
  const local = Math.min(1, Math.max(0, (y - current.offsetTop) / Math.max(1, nextTop - current.offsetTop)));
  return { index, local, scene: Math.min(chapters.length - 1, index + local) };
}

function updateScroll() {
  const position = getJourneyPosition();
  setActive(position.index);
  document.documentElement.style.setProperty('--mobile-story-progress', position.local.toFixed(4));
  world.update(position.scene / Math.max(1, chapters.length - 1));
}

window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll, { passive: true });
updateScroll();
