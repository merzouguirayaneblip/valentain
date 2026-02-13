const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const mainCard = document.getElementById('main-card');
const celebrationScreen = document.getElementById('celebration-screen');
const question = document.getElementById('question');
const valentimeImg = document.getElementById('valentine-img');

const noTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You're breaking my heart ;(",
    "Please? :(",
    "I'll be very sad...",
    "Okay fine, I'll stop asking",
    "Just kidding, CLICK YES!"
];

const catImages = [
    "https://media.tenor.com/twa_4r6X418AAAAi/milk-and-mocha-cat.gif",
    "https://media.tenor.com/vi9YfK9lVpIAAAAi/sad-cry.gif",
    "https://media.tenor.com/mO_07Q7DQXIAAAAi/cute-sad.gif",
    "https://media.tenor.com/2Y_Wv3uUnSAAAAi/peach-goma.gif",
    "https://media.tenor.com/eE_0u-1M9iEAAAAi/cry-meme.gif"
];

let noCount = 0;
let yesScale = 1;

// Background Hearts Generator
function createHeart() {
    const heartContainer = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.3;

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);

// Interaction Logic
function handleNoAction() {
    noCount++;

    // Change "No" text
    if (noCount < noTexts.length) {
        noBtn.innerText = noTexts[noCount];
    } else {
        // After reaching the end, pick random texts or keep the last one
        noBtn.innerText = noTexts[Math.floor(Math.random() * (noTexts.length - 5)) + 5];
    }

    // Make "Yes" button bigger - NO LIMIT!
    const currentFontSize = 1.2 + noCount * 0.4;
    const currentPaddingV = 0.8 + noCount * 0.15;
    const currentPaddingH = 2.5 + noCount * 0.5;

    yesBtn.style.fontSize = `${currentFontSize}rem`;
    yesBtn.style.padding = `${currentPaddingV}rem ${currentPaddingH}rem`;

    // Change image randomly as she says no
    if (noCount % 2 === 0) {
        const randomImg = catImages[Math.floor(Math.random() * catImages.length)];
        valentimeImg.src = randomImg;
    }

    moveNoButton();
}

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleNoAction();
});

noBtn.addEventListener('mouseover', handleNoAction);

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleNoAction();
});

function moveNoButton() {
    const padding = 20;
    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    // Strictly stay within the visible screen area (window bounds)
    const maxWidth = window.innerWidth - buttonWidth - padding;
    const maxHeight = window.innerHeight - buttonHeight - padding;

    // Ensure we don't get negative values on tiny screens
    const x = Math.max(padding, Math.random() * maxWidth);
    const y = Math.max(padding, Math.random() * maxHeight);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

// Ensure button stays in view if window is resized or phone is rotated
window.addEventListener('resize', () => {
    if (noBtn.style.position === 'fixed') {
        moveNoButton();
    }
});

yesBtn.addEventListener('click', () => {
    mainCard.classList.add('hidden');
    celebrationScreen.classList.remove('hidden');

    // Add extra celebration hearts
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, Math.random() * 1000);
    }
});
