const wheel = document.getElementById('wheel');
const result = document.getElementById('result');
const spinButton = document.getElementById('spinButton');
const spinNow = document.getElementById('spinNow');

const options = [
  { label: 'Join the Movement', angleRange: [0, 120] },
  { label: 'Take the 30-Day Challenge', angleRange: [120, 240] },
  { label: 'Book Shawn to Speak', angleRange: [240, 360] }
];

let currentRotation = 0;
let spinning = false;

function getResultFromAngle(finalAngle) {
  const normalized = ((360 - (finalAngle % 360)) + 90) % 360;
  if (normalized >= 0 && normalized < 120) return options[0].label;
  if (normalized >= 120 && normalized < 240) return options[1].label;
  return options[2].label;
}

function spinWheel() {
  if (spinning) return;
  spinning = true;
  result.textContent = 'Spinning...';

  const extraRotation = 1800 + Math.floor(Math.random() * 1440);
  currentRotation += extraRotation;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  window.setTimeout(() => {
    const choice = getResultFromAngle(currentRotation);
    result.textContent = `Your next step: ${choice}`;
    spinning = false;
  }, 5000);
}

spinButton.addEventListener('click', spinWheel);
spinNow.addEventListener('click', spinWheel);
