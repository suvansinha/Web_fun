const grid = document.getElementById('grid');
const movesCounter = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const message = document.getElementById('message');

const emojis = ['🐶','🐱','🐭','🐰','🦊','🐻','🐼','🐨'];

let cards = [];
let flipped = [];
let moves = 0;
let timer;
let seconds = 0;
let matchedPairs = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startGame() {
  clearInterval(timer);
  seconds = 0;
  timerDisplay.textContent = '0';
  moves = 0;
  movesCounter.textContent = moves;
  message.textContent = '';
  matchedPairs = 0;
  flipped = [];
  cards = shuffle([...emojis, ...emojis]);
  grid.innerHTML = '';
  cards.forEach((emoji, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.index = index;
    card.dataset.emoji = emoji;
    card.addEventListener('click', flipCard);
    grid.appendChild(card);
  });
  timer = setInterval(() => {
    seconds++;
    timerDisplay.textContent = seconds;
  }, 1000);
}

function flipCard() {
  if (flipped.length === 2 || this.classList.contains('flipped')) return;
  this.textContent = this.dataset.emoji;
  this.classList.add('flipped');
  flipped.push(this);
  if (flipped.length === 2) {
    moves++;
    movesCounter.textContent = moves;
    if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
      matchedPairs++;
      flipped = [];
      if (matchedPairs === emojis.length) {
        clearInterval(timer);
        message.textContent = `🎉 Nice! You completed the game in ${moves} moves and ${seconds} seconds.`;
      }
    } else {
      setTimeout(() => {
        flipped.forEach(card => {
          card.textContent = '';
          card.classList.remove('flipped');
        });
        flipped = [];
      }, 800);
    }
  }
}

// Start the game on page load
startGame();
