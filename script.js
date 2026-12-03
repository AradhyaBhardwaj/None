// Project: Apology Card
// Author: Aradhya Bhardwaj

// Screen Elements
const screen1 = document.getElementById('screen-1');
const screen2 = document.getElementById('screen-2');
const screen3 = document.getElementById('screen-3');
const screenSad = document.getElementById('screen-sad');
const screenSuperSad = document.getElementById('screen-super-sad');

const decor1 = document.getElementById('decor-screen-1');
const decor2 = document.getElementById('decor-screen-2');
const decor3 = document.getElementById('decor-screen-3');
const decorSad = document.getElementById('decor-screen-sad');
const decorSuperSad = document.getElementById('decor-screen-super-sad');

// Buttons & Interactive Elements
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const btnIdk = document.getElementById('btn-idk');
const btnForgiveFinal = document.getElementById('btn-forgive-final');
const btnSadForgive = document.getElementById('btn-sad-forgive');
const btnSadMad = document.getElementById('btn-sad-mad');
const btnSuperForgive = document.getElementById('btn-super-forgive');
const btnSuperMad = document.getElementById('btn-super-mad');
const btnInfiniteLove = document.getElementById('btn-infinite-love');
const loveRainContainer = document.getElementById('love-rain');

const screens = {
  'screen-1': screen1,
  'screen-2': screen2,
  'screen-3': screen3,
  'screen-sad': screenSad,
  'screen-super-sad': screenSuperSad
};
const decorations = {
  'screen-1': decor1,
  'screen-2': decor2,
  'screen-3': decor3,
  'screen-sad': decorSad,
  'screen-super-sad': decorSuperSad
};
const screenModes = {
  'screen-2': 'screen-2-mode',
  'screen-3': 'screen-3-mode',
  'screen-sad': 'screen-sad-mode',
  'screen-super-sad': 'screen-super-sad-mode'
};
const screenModeClasses = Object.values(screenModes);
let superMadWasDodged = false;

function renderScreen(screenName) {
  Object.entries(screens).forEach(([name, screen]) => {
    screen.classList.toggle('active', name === screenName);
    screen.classList.toggle('hidden', name !== screenName);
    decorations[name].classList.toggle('hidden', name !== screenName);
  });

  document.body.classList.remove(...screenModeClasses);
  if (screenModes[screenName]) {
    document.body.classList.add(screenModes[screenName]);
  }
  if (screenName === 'screen-super-sad') {
    window.setTimeout(() => {
      if (screenSuperSad.classList.contains('active') && !superMadWasDodged) {
        positionSuperMadInViewport(false);
      }
    }, 1000);
  }
}

function navigateTo(screenName) {
  history.pushState({ screen: screenName }, '', window.location.href);
  renderScreen(screenName);
}

history.replaceState({ screen: 'screen-1' }, '', window.location.href);
window.addEventListener('popstate', (event) => {
  renderScreen(event.state && screens[event.state.screen] ? event.state.screen : 'screen-1');
});

// Transition: Screen 1 -> Screen 2 (Forgive path)
btnNo.addEventListener('click', () => {
  navigateTo('screen-2');
});

// Transition: Screen 1 -> Screen Sad (Still mad path)
btnYes.addEventListener('click', () => {
  navigateTo('screen-sad');
});

// Transition: Screen 2 -> Screen 1 (Return back)
btnIdk.addEventListener('click', () => {
  if (history.state && history.state.screen === 'screen-2') {
    history.back();
  } else {
    navigateTo('screen-1');
  }
});

// Transition: Screen 2 -> Screen 3 (Celebration Climax)
btnForgiveFinal.addEventListener('click', () => {
  navigateTo('screen-3');
});

// Transition: Screen Sad -> Screen 3 (Celebration Climax)
btnSadForgive.addEventListener('click', () => {
  navigateTo('screen-3');
});

// Transition: Screen Sad -> Screen Super Sad (Refused again: "jodi abar no kore")
btnSadMad.addEventListener('click', () => {
  navigateTo('screen-super-sad');
});

// Screen Super Sad: Playful Dodging with extreme emotional pleading
const phrasesSuper = [
  "Look at my tears! 🌊😭",
  "I'll do all your chores! 🧹🥺",
  "Free snacks & ice cream! 🍦💖",
  "I'm on my knees! 🙇‍♂️💔",
  "Have mercy please! 🥺",
  "Say yes please! 😭❤️"
];
let countSuper = 0;

function dodgeSuperMad() {
  countSuper++;
  btnSuperMad.textContent = phrasesSuper[countSuper % phrasesSuper.length];
  superMadWasDodged = true;
  positionSuperMadInViewport(true);
  const scale = Math.min(1.4, 1 + countSuper * 0.08);
  btnSuperForgive.style.transform = `scale(${scale})`;
}

function positionSuperMadInViewport(randomize) {
  const previousTransition = btnSuperMad.style.transition;
  btnSuperMad.style.transition = 'none';
  btnSuperMad.style.transform = 'none';
  const rect = btnSuperMad.getBoundingClientRect();
  const margin = 12;
  let minX = margin - rect.left;
  let maxX = window.innerWidth - margin - rect.right;
  let minY = margin - rect.top;
  let maxY = Math.min(window.innerHeight - margin - rect.bottom, 80);

  if (minX > maxX) minX = maxX = (window.innerWidth - rect.width) / 2 - rect.left;
  if (minY > maxY) minY = maxY = (window.innerHeight - rect.height) / 2 - rect.top;

  const x = randomize ? minX + Math.random() * (maxX - minX) : Math.max(minX, Math.min(0, maxX));
  const y = randomize ? minY + Math.random() * (maxY - minY) : Math.max(minY, Math.min(0, maxY));
  btnSuperMad.style.transform = `translate(${x}px, ${y}px)`;
  btnSuperMad.getBoundingClientRect();
  btnSuperMad.style.transition = previousTransition;
}

btnSuperMad.addEventListener('mouseenter', dodgeSuperMad);
btnSuperMad.addEventListener('click', dodgeSuperMad);
btnSuperMad.addEventListener('touchstart', (e) => { e.preventDefault(); dodgeSuperMad(); });

// Transition: Screen Super Sad -> Screen 3 (Celebration Climax)
btnSuperForgive.addEventListener('click', () => {
  navigateTo('screen-3');
});

// Screen 3: "Love You to Infinity" Rain Shower Effect
const loveWords = [
  "i love you ❤️",
  "love you ∞",
  "forever yours 💖",
  "ilysm 💕",
  "i love you so much 🥰",
  "my whole world 🌎✨",
  "always & forever 💖",
  "love you unconditionally 🥺❤️",
  "never letting you go 💕",
  "you & me forever ∞",
  "i love you 💖",
  "cutie pie 🥰",
  "my heart is yours ❤️"
];

const loveColors = ["#e63963", "#c9184a", "#ff758f", "#f4a261", "#d62828", "#ff4d6d"];

function triggerLoveRain() {
  if (!loveRainContainer) return;
  // Spawn flurry of 42 small love text droplets falling across screen
  for (let i = 0; i < 42; i++) {
    setTimeout(() => {
      const drop = document.createElement('span');
      drop.className = 'love-drop';
      drop.textContent = loveWords[Math.floor(Math.random() * loveWords.length)];

      const x = Math.random() * 92 + 4;
      const dur = (2.2 + Math.random() * 2.2).toFixed(2);
      const delay = (Math.random() * 0.8).toFixed(2);
      const rot = (Math.random() * 30 - 15).toFixed(1);
      const sz = (0.78 + Math.random() * 0.32).toFixed(2) + 'rem';
      const col = loveColors[Math.floor(Math.random() * loveColors.length)];

      drop.style.setProperty('--x', `${x}%`);
      drop.style.setProperty('--dur', `${dur}s`);
      drop.style.setProperty('--delay', `${delay}s`);
      drop.style.setProperty('--rot', `${rot}deg`);
      drop.style.setProperty('--sz', sz);
      drop.style.setProperty('--col', col);

      loveRainContainer.appendChild(drop);

      setTimeout(() => {
        drop.remove();
      }, (parseFloat(dur) + parseFloat(delay) + 0.4) * 1000);
    }, i * 40);
  }
}

if (btnInfiniteLove) {
  btnInfiniteLove.addEventListener('click', triggerLoveRain);
  btnInfiniteLove.addEventListener('touchstart', (e) => {
    e.preventDefault();
    triggerLoveRain();
  });
}
