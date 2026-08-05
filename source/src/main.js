import './styles.css';

const chapters = [...document.querySelectorAll('.chapter')];
const indexLabel = document.querySelector('.rail-index');
const railMarker = document.querySelector('.rail-line i');
document.querySelector('#year').textContent = new Date().getFullYear();

const mobileQuery = matchMedia('(max-width: 800px), (pointer: coarse), (hover: none)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#world');
let world = { update() {} };
let activeIndex = -1;

const sceneNames = chapters.map((chapter, index) => {
  if (index === 0) return 'From signal to product';
  const caseLabel = chapter.querySelector('.case-panel header span:last-child');
  if (caseLabel) return caseLabel.textContent.trim();
  const kicker = chapter.querySelector('.kicker');
  return kicker?.textContent.trim() || chapter.querySelector('h2')?.textContent.trim() || `Chapter ${index + 1}`;
});

const mobileCaptions = [
  'Listen · Decide · Build',
  'Vehicle signals become workshop recommendations',
  '62K cases become focused expert work',
  'Error segments become engineering insight',
  'Bids and asks meet in under a millisecond',
  'A customer request becomes mobile data',
  'Cloud options compared with evidence',
  'Research becomes a testable proposition',
  'Product thinking becomes working software',
  'The people behind the proof',
  'Engineering depth meets product judgment',
  'Start the next product conversation',
];

const brandLogos = {
  1: ['scania.svg', 'Scania'],
  2: ['axis.svg', 'Axis Communications'],
  3: ['ericsson.svg', 'Ericsson'],
  4: ['nasdaq.svg', 'Nasdaq'],
  5: ['tele2.png', 'Tele2'],
  6: ['ifs.png', 'IFS'],
};

function addMobileIllustrations() {
  chapters.forEach((chapter, index) => {
    if (chapter.querySelector('.mobile-art')) return;
    const art = document.createElement('div');
    art.className = `mobile-art mobile-art-${index}`;
    art.setAttribute('aria-hidden', 'true');
    const logo = brandLogos[index]
      ? `<span class="mobile-brand-logo"><img src="/assets/logos/${brandLogos[index][0]}" alt="${brandLogos[index][1]} logo" /></span>`
      : '';
    art.innerHTML = `
      <div class="mobile-art-head"><span>${sceneNames[index]}</span><b>${String(index + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}</b></div>
      <div class="mobile-art-canvas">${logo}${'<i></i>'.repeat(9)}<strong></strong></div>
      <div class="mobile-art-caption">${mobileCaptions[index]}</div>`;
    chapter.prepend(art);
  });
}
if (mobileQuery.matches) addMobileIllustrations();

async function startWorld() {
  if (mobileQuery.matches || reducedMotion) return;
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
}

function getJourneyPosition() {
  const y = scrollY + innerHeight * (mobileQuery.matches ? 0.34 : 0.12);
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
  if (!mobileQuery.matches) world.update(position.scene / Math.max(1, chapters.length - 1));
}

window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll, { passive: true });
mobileQuery.addEventListener('change', () => location.reload());
updateScroll();
