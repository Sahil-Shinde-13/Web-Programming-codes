const boxes = document.querySelectorAll('.box');
const playBtn = document.getElementById('playBtn');
const chancesEl = document.getElementById('chances');
const statusEl = document.querySelector('.status');

let treasureIndex = null;   // which box (1–9) holds the treasure
let chancesLeft = 3;
let gameActive = false;

function startGame() {
    // Reset state
    treasureIndex = Math.floor(Math.random() * 9) + 1;
    chancesLeft = 3;
    gameActive = true;

    // Reset UI
    boxes.forEach(box => {
        box.textContent = '?';
        box.classList.remove('wrong', 'treasure', 'disabled');
    });

    chancesEl.textContent = chancesLeft;
    statusEl.innerHTML = `Game started! You have <span id="chances">${chancesLeft}</span> chances.`;
    // Re-query chancesEl because we replaced innerHTML
    // (simpler: update a dedicated element — see note below)
}

function endGame(won) {
    gameActive = false;
    boxes.forEach(box => box.classList.add('disabled'));

    // Reveal where the treasure was
    boxes[treasureIndex - 1].classList.add('treasure');
    boxes[treasureIndex - 1].textContent = '💰';

    statusEl.textContent = won
        ? '🎉 You found the treasure! Click Play to play again.'
        : '💀 Out of chances! Click Play to try again.';
}

function handleBoxClick(e) {
    if (!gameActive) return;

    const box = e.currentTarget;
    const index = Number(box.dataset.index);

    // Prevent clicking the same box twice
    if (box.classList.contains('wrong') || box.classList.contains('treasure')) return;

    if (index === treasureIndex) {
        box.textContent = '💰';
        box.classList.add('treasure');
        endGame(true);
        return;
    }

    // Wrong guess
    box.textContent = '❌';
    box.classList.add('wrong');
    chancesLeft--;

    if (chancesLeft === 0) {
        endGame(false);
    } else {
        // Update chances display
        const chancesSpan = document.getElementById('chances');
        if (chancesSpan) chancesSpan.textContent = chancesLeft;
        statusEl.innerHTML = `Wrong! You have <span id="chances">${chancesLeft}</span> chance${chancesLeft === 1 ? '' : 's'} left.`;
    }
}

// Wire up events
boxes.forEach(box => box.addEventListener('click', handleBoxClick));
playBtn.addEventListener('click', startGame);