const levels = {
    easy: { pairs: 2, time: 15, cols: 2 },
    medium: { pairs: 4, time: 30, cols: 4 },
    hard: { pairs: 6, time: 45, cols: 4 }
};

let cards = [], flippedCards = [], matchedCount = 0;
let timer, timeLeft, isGameActive = false;

const grid = document.getElementById('game-grid');
const timerDisplay = document.getElementById('timer');

function initGame() {
    const levelKey = document.getElementById('level-select').value;
    const config = levels[levelKey];
    
    
    timeLeft = config.time;
    matchedCount = 0;
    flippedCards = [];
    isGameActive = true;
    timerDisplay.textContent = timeLeft;
    
    
    grid.style.gridTemplateColumns = `repeat(${config.cols}, 100px)`;
    
    const icons = ['🍎', '🍌', '🍇', '🍒', '🍍', '🥝'];
    let gameIcons = icons.slice(0, config.pairs);
    cards = [...gameIcons, ...gameIcons];
    
    shuffle(cards);
    renderBoard();
    startTimer();
}

function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}

function renderBoard() {
    grid.innerHTML = '';
    cards.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.icon = icon;
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    if (!isGameActive || flippedCards.length === 2 || this.classList.contains('flipped')) return;

    this.classList.add('flipped');
    this.textContent = this.dataset.icon;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.icon === card2.dataset.icon) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedCount++;
        flippedCards = [];
        if (matchedCount === cards.length / 2) {
            clearInterval(timer);
            alert("WON! You matched all pairs within time.");
            isGameActive = false;
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '';
            card2.textContent = '';
            flippedCards = [];
        }, 1000);
    }
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            isGameActive = false;
            alert("LOST! Time is up.");
        }
    }, 1000);
}
function useHint() {
    if (!isGameActive || timeLeft <= 5) return;
    timeLeft -= 5;
    timerDisplay.textContent = timeLeft;

    const allCards = document.querySelectorAll('.card:not(.matched)');
    allCards.forEach(card => {
        card.classList.add('flipped');
        card.textContent = card.dataset.icon;
    });
    setTimeout(() => {
        allCards.forEach(card => {
            if (!flippedCards.includes(card)) {
                card.classList.remove('flipped');
                card.textContent = '';
            }
        });
    }, 1500);
}

document.getElementById('start-btn').addEventListener('click', initGame);
document.getElementById('restart-btn').addEventListener('click', initGame);
document.getElementById('hint-btn').addEventListener('click', useHint);