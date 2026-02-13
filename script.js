/* ==========================================
   Valentine Gacha — My Melody Theme 🎀
   Multi-Page Version: Welcome → Letter → Love Ask → Gacha
   ========================================== */

// ==========================================
// Gacha Pool Data
// ==========================================
const goodLuckPool = [
    { emoji: '💕', message: 'วันนี้จะได้กอดแน่นๆ จากคนที่รัก', sub: 'รักมากนะ~ 💗' },
    { emoji: '🎁', message: 'มีของขวัญเซอร์ไพรส์รออยู่!', sub: 'ตื่นเต้นจัง~' },
    { emoji: '🍰', message: 'จะได้ไปกินของอร่อยด้วยกัน', sub: 'เลือกร้านเลย~' },
    { emoji: '💋', message: 'จะได้รับจูบหวานๆ 100 ที', sub: 'พร้อมยัง?~ 😘' },
    { emoji: '🌸', message: 'คนข้างๆรักมากกว่าที่คิดนะ', sub: 'เชื่อเถอะ~' },
    { emoji: '⭐', message: 'โชคดีมากๆ! ชีวิตรักสดใสวันนี้', sub: 'แจ่มกว่าดาว~' },
    { emoji: '🎀', message: 'จะได้ยินคำว่า "รัก" วันนี้แน่นอน', sub: 'ฟังให้ดีนะ~' },
    { emoji: '💌', message: 'มีความสุขรอคุณอยู่ข้างหน้า', sub: 'สิ่งดีๆ กำลังมา~' },
    { emoji: '🧸', message: 'จะได้ถูกกอดไม่ปล่อยทั้งวัน', sub: 'หนีไม่ได้แล้ว~' },
    { emoji: '🌈', message: 'ความรักจะสวยงามเหมือนสายรุ้ง', sub: 'สดใสมาก~' },
    { emoji: '🍫', message: 'จะได้ช็อกโกแลตหวานๆ จากคนรัก', sub: 'หวานเหมือนเธอ~' },
    { emoji: '💐', message: 'จะได้รับดอกไม้สวยๆ วันนี้', sub: 'สวยเหมือนเธอ~' },
    { emoji: '✨', message: 'ทุกสิ่งที่ขอจะเป็นจริงในวันนี้', sub: 'เวทมนตร์แห่งรัก~' },
    { emoji: '🎵', message: 'จะได้ฟังเพลงรักหวานๆ ด้วยกัน', sub: 'เปิดเพลงเลย~' },
    { emoji: '🏠', message: 'จะมีเวลาอยู่ด้วยกันสองต่อสอง', sub: 'มีแค่เราสอง~' },
    { emoji: '🦋', message: 'หัวใจเต้นแรงทุกครั้งที่เจอเธอ', sub: 'ใจเต้นตึกตัก~' },
    { emoji: '🩷', message: 'เธอคือคนที่ทำให้โลกนี้สวยขึ้น', sub: 'จริงๆ นะ~' },
    { emoji: '🫧', message: 'ความรักของเราจะคงอยู่ตลอดไป', sub: 'ไม่มีวันหมด~' },
    { emoji: '🥰', message: 'แค่เห็นหน้าก็มีความสุขแล้ว', sub: 'ยิ้มไม่หุบเลย~' },
    { emoji: '🎠', message: 'จะพาไปเดทสุดโรแมนติก!', sub: 'เตรียมตัวนะ~' },
    { emoji: '🌙', message: 'คืนนี้จะฝันดีถึงคนที่รัก', sub: 'ฝันหวานๆ นะ~' },
    { emoji: '🍓', message: 'ความรักหวานเหมือนสตรอว์เบอร์รี่', sub: 'อร่อยจัง~' },
    { emoji: '👫', message: 'จับมือกันไปด้วยกันนะ ไม่ปล่อยเลย', sub: 'กุมมือแน่นๆ~' },
    { emoji: '🎆', message: 'ความรักของเราสวยงามเหมือนพลุ', sub: 'สว่างสดใส~' },
    { emoji: '🐻', message: 'จะเป็นตุ๊กตาหมีให้กอดทั้งวัน', sub: 'นุ่มนิ่มมาก~' },
];

const ballColors = [
    '#FF69B4', '#FFD700', '#FF1493', '#87CEEB', '#DDA0DD',
    '#FFB6C1', '#FFA500', '#FF6B9D', '#E8D5F5', '#FF4081',
    '#FFE4E1', '#F8BBD0', '#CE93D8', '#EF9A9A', '#FFCC80'
];

// ==========================================
// State
// ==========================================
let currentPage = 1;
let pullCount = 0;
let isAnimating = false;
let history = [];
let musicPlaying = false;

// ==========================================
// Page Navigation
// ==========================================
function goToPage(pageNum) {
    if (isAnimating) return;
    isAnimating = true;

    const currentEl = document.getElementById(`page${currentPage}`);
    const nextEl = document.getElementById(`page${pageNum}`);

    // Animate current page out
    currentEl.classList.add('leaving');
    currentEl.classList.remove('active');

    setTimeout(() => {
        currentEl.classList.remove('leaving');
        currentEl.style.display = 'none';

        // Show next page
        nextEl.style.display = 'block';
        nextEl.classList.add('active');

        currentPage = pageNum;
        isAnimating = false;

        // Trigger page-specific actions
        onPageEnter(pageNum);
    }, 600);
}

function onPageEnter(pageNum) {
    if (pageNum === 2) {
        // Page 2: Show envelope scene, wait for kiss
        const envelopeScene = document.getElementById('envelopeScene');
        const letterCard = document.getElementById('letterCard');
        envelopeScene.style.display = 'flex';
        letterCard.classList.remove('visible');
        letterCard.style.display = 'none';
    }
    if (pageNum === 4) {
        // Page 4: Gacha — init balls
        initBalls();
    }
}

// ==========================================
// Kiss to Open Envelope
// ==========================================
async function kissToOpen() {
    const kissBtn = document.getElementById('kissBtn');
    kissBtn.disabled = true;

    const kissLabel = kissBtn.querySelector('.kiss-label');
    const kissEmoji = kissBtn.querySelector('.kiss-emoji');
    kissLabel.textContent = 'กำลังฟังเสียงจุ้บ...';
    kissEmoji.textContent = '🎤';
    kissBtn.classList.add('recording');

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        const chunks = [];

        // Set up volume detection
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        let peakVolume = 0;

        // Monitor volume during recording
        const volumeCheck = setInterval(() => {
            analyser.getByteFrequencyData(dataArray);
            const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
            if (avg > peakVolume) peakVolume = avg;
        }, 50);

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunks.push(e.data);
        };

        mediaRecorder.onstop = () => {
            clearInterval(volumeCheck);
            stream.getTracks().forEach(track => track.stop());
            audioCtx.close();

            // Check if kiss sound was detected (threshold ~15)
            if (peakVolume < 15) {
                // No kiss detected!
                kissBtn.classList.remove('recording');
                kissLabel.textContent = 'ยังไม่ได้ยิน! ลองอีก~';
                kissEmoji.textContent = '😘';
                kissBtn.disabled = false;

                // Show hint message
                const hint = document.querySelector('.kiss-hint');
                if (hint) {
                    hint.textContent = 'จุ้บดังๆอีกนิดนะ~ ยังไม่ได้ยินเลย 💋';
                    hint.style.color = '#FF3366';
                    hint.style.fontWeight = '600';
                }

                // Reset button text after 2s
                setTimeout(() => {
                    kissLabel.textContent = 'จุ้บ!';
                    kissEmoji.textContent = '💋';
                    if (hint) {
                        hint.textContent = 'กดปุ่มจุ๊บให้ดังๆนะ~';
                        hint.style.color = '';
                        hint.style.fontWeight = '';
                    }
                }, 2000);
                return;
            }

            // Kiss detected! Play it back and open envelope
            const blob = new Blob(chunks, { type: 'audio/webm' });
            const audioUrl = URL.createObjectURL(blob);
            const audio = new Audio(audioUrl);
            audio.volume = 1.0;
            audio.play().catch(() => { });
            kissBtn.classList.remove('recording');
            triggerEnvelopeOpen();
        };

        mediaRecorder.start();
        kissLabel.textContent = 'จุ้บเลย~! 3...';
        kissEmoji.textContent = '💋';
        setTimeout(() => { kissLabel.textContent = 'จุ้บเลย~! 2...'; }, 500);
        setTimeout(() => { kissLabel.textContent = 'จุ้บเลย~! 1...'; }, 1000);
        setTimeout(() => { mediaRecorder.stop(); }, 1500);

    } catch (err) {
        kissBtn.classList.remove('recording');
        kissLabel.textContent = 'จุ้บ!';
        kissEmoji.textContent = '💋';
        playKissSoundFallback();
        triggerEnvelopeOpen();
    }
}

function triggerEnvelopeOpen() {
    spawnKissEmojis();
    const envelope = document.getElementById('cuteEnvelope');
    const envFlap = document.getElementById('envFlap');
    envelope.classList.add('kissed');
    setTimeout(() => { envFlap.classList.add('opened'); }, 600);
    setTimeout(() => { envelope.classList.add('fly-away'); }, 1200);
    setTimeout(() => {
        document.getElementById('envelopeScene').style.display = 'none';
        const letterCard = document.getElementById('letterCard');
        letterCard.style.display = 'block';
        letterCard.classList.add('visible');
        playMusic();
        const lines = document.querySelectorAll('.letter-line');
        lines.forEach((line, index) => {
            setTimeout(() => { line.classList.add('show'); }, 500 + index * 700);
        });
    }, 1800);
}

function playKissSoundFallback() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.2);
    } catch (e) { }
}

function spawnKissEmojis() {
    const scene = document.getElementById('envelopeScene');
    const emojis = ['💋', '💕', '💗', '😘', '💖', '🩷'];

    for (let i = 0; i < 12; i++) {
        const span = document.createElement('span');
        span.className = 'flying-kiss';
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.style.setProperty('--fk-x', (Math.random() * 200 - 100) + 'px');
        span.style.setProperty('--fk-y', -(Math.random() * 150 + 50) + 'px');
        span.style.setProperty('--fk-r', (Math.random() * 360) + 'deg');
        span.style.setProperty('--fk-delay', (Math.random() * 0.3) + 's');
        span.style.setProperty('--fk-size', (1 + Math.random() * 1.5) + 'rem');
        scene.appendChild(span);

        // Clean up after animation
        setTimeout(() => span.remove(), 1500);
    }
}

// ==========================================
// Love Letter Sequence (kept for compatibility)
// ==========================================
function startLetterSequence() {
    // Now handled by kissToOpen
}

// ==========================================
// Music Control
// ==========================================
function playMusic() {
    const audio = document.getElementById('bgMusic');
    audio.volume = 0.4;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            musicPlaying = true;
            document.getElementById('musicIcon').textContent = '🔊';
        }).catch(() => {
            // Autoplay blocked — user can click toggle
            musicPlaying = false;
            document.getElementById('musicIcon').textContent = '🔇';
        });
    }
}

function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    if (musicPlaying) {
        audio.pause();
        musicPlaying = false;
        document.getElementById('musicIcon').textContent = '🔇';
    } else {
        audio.volume = 0.4;
        audio.play().then(() => {
            musicPlaying = true;
            document.getElementById('musicIcon').textContent = '🔊';
        }).catch(() => { });
    }
}

// ==========================================
// Particle System
// ==========================================
function createParticles() {
    const container = document.getElementById('particles');
    const emojis = ['💕', '🌸', '🎀', '💖', '✨', '🩷', '💗', '🫧', '🦋'];

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.setProperty('--left', `${Math.random() * 100}%`);
        particle.style.setProperty('--duration', `${8 + Math.random() * 12}s`);
        particle.style.setProperty('--delay', `${Math.random() * 10}s`);
        particle.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;
        container.appendChild(particle);
    }
}

// ==========================================
// Love Ask Page — Runaway Button
// ==========================================
let noClickCount = 0;

function runAwayButton() {
    const noBtn = document.getElementById('loveNoBtn');
    const yesBtn = document.getElementById('loveYesBtn');
    const container = document.getElementById('loveAskButtons');

    noClickCount++;

    // Get the page boundaries
    const pageEl = document.getElementById('page3');
    const pageRect = pageEl.getBoundingClientRect();

    // Calculate random position within page bounds (with padding)
    const btnW = noBtn.offsetWidth;
    const btnH = noBtn.offsetHeight;
    const padding = 30;
    const maxX = pageRect.width - btnW - padding;
    const maxY = pageRect.height - btnH - padding;

    const randomX = padding + Math.random() * maxX;
    const randomY = padding + Math.random() * maxY;

    // Make the button absolute and fly away
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '999';
    noBtn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

    // Shrink the no button over time
    const scale = Math.max(0.5, 1 - noClickCount * 0.08);
    noBtn.style.transform = `scale(${scale}) rotate(${(Math.random() - 0.5) * 40}deg)`;

    // Grow the yes button
    const yesScale = Math.min(1.5, 1 + noClickCount * 0.06);
    yesBtn.style.transform = `scale(${yesScale})`;

    // Change the no button text to be more desperate
    const noTexts = [
        '💔 ไม่รัก',
        '😰 แน่ใจอ่ะ?',
        '😭 หากันไม่เจอ!',
        '🏃 หนีไปไหน!',
        '🙅 กดไม่ได้!!',
        '🫣 หายไปแล้ว~',
        '👻 จะหนีไป!',
        '🙈 กดรักเถอะ!',
    ];
    if (noClickCount <= noTexts.length) {
        noBtn.textContent = noTexts[noClickCount - 1];
    }
}

function onLoveYes() {
    const buttons = document.getElementById('loveAskButtons');
    const success = document.getElementById('loveSuccess');
    const noBtn = document.getElementById('loveNoBtn');
    const gifSection = document.querySelector('.love-ask-gif');
    const title = document.querySelector('.love-ask-title');
    const sub = document.querySelector('.love-ask-sub');

    // Hide elements
    buttons.style.display = 'none';
    noBtn.style.display = 'none';
    if (gifSection) gifSection.style.display = 'none';
    if (title) title.style.display = 'none';
    if (sub) sub.style.display = 'none';

    // Show success
    success.style.display = 'flex';

    // Create celebration hearts
    createLoveHearts();
}

function createLoveHearts() {
    const page = document.getElementById('page3');
    const hearts = ['💕', '💖', '💗', '💓', '❤️', '🌸', '✨', '🎉', '🩷', '💋'];

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.className = 'celebration-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (2 + Math.random() * 3) + 's';
        heart.style.animationDelay = (Math.random() * 1) + 's';
        heart.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
        page.appendChild(heart);

        // Clean up after animation
        setTimeout(() => heart.remove(), 6000);
    }
}

// ==========================================
// Init capsule balls
// ==========================================
function initBalls() {
    const balls = document.querySelectorAll('.ball');
    balls.forEach((ball) => {
        const dur = (3 + Math.random() * 4).toFixed(1);
        const delay = (Math.random() * 3).toFixed(1);
        ball.style.setProperty('--float-dur', `${dur}s`);
        ball.style.setProperty('--float-delay', `${delay}s`);
    });
}

// ==========================================
// Confetti
// ==========================================
function createConfetti(container, count = 40) {
    container.innerHTML = '';
    const colors = ['#FF69B4', '#FF1493', '#FFD700', '#FF6B9D', '#FFB6C1', '#FFA500', '#FF4081', '#E91E63'];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = 6 + Math.random() * 8;
        const isCircle = Math.random() > 0.5;

        piece.style.left = `${Math.random() * 100}%`;
        piece.style.width = `${size}px`;
        piece.style.height = `${size}px`;
        piece.style.backgroundColor = color;
        piece.style.borderRadius = isCircle ? '50%' : '2px';
        piece.style.setProperty('--fall-duration', `${1 + Math.random() * 2}s`);
        piece.style.setProperty('--fall-delay', `${Math.random() * 0.5}s`);

        container.appendChild(piece);
    }
}

// ==========================================
// Dispensed ball
// ==========================================
function showDispensedBall() {
    const dispensedBall = document.getElementById('dispensedBall');
    const color = ballColors[Math.floor(Math.random() * ballColors.length)];
    dispensedBall.style.display = 'block';
    dispensedBall.style.background = `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.7), ${color} 50%, color-mix(in srgb, ${color} 70%, #000) 100%)`;
    dispensedBall.style.animation = 'none';
    dispensedBall.offsetHeight;
    dispensedBall.style.animation = 'ballDrop 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
}

function hideDispensedBall() {
    document.getElementById('dispensedBall').style.display = 'none';
}


// ==========================================
// Gacha Logic
// ==========================================
function pullGacha() {
    if (isAnimating) return;
    isAnimating = true;

    const btn = document.getElementById('pullBtn');
    btn.disabled = true;
    hideDispensedBall();

    const result = goodLuckPool[Math.floor(Math.random() * goodLuckPool.length)];

    pullCount++;
    document.getElementById('count').textContent = pullCount;

    animateGachaPull(result);
}

async function animateGachaPull(result) {
    const machine = document.getElementById('gachaMachine');
    const crankKnob = document.getElementById('crankKnob');
    const overlay = document.getElementById('modalOverlay');
    const cardInner = document.getElementById('cardInner');
    const resultCard = document.getElementById('resultCard');
    const confettiContainer = document.getElementById('confetti');

    // Reset
    cardInner.classList.remove('flipped');
    resultCard.style.display = 'block';
    confettiContainer.innerHTML = '';

    // Step 1: Turn crank
    crankKnob.classList.add('turning');
    await sleep(400);

    // Step 2: Shake machine
    machine.classList.add('shaking');
    await sleep(900);
    machine.classList.remove('shaking');
    crankKnob.classList.remove('turning');

    // Step 3: Dispense ball
    showDispensedBall();
    await sleep(600);

    // Step 4: Show modal
    overlay.classList.add('active');
    await sleep(500);

    // Step 5: Set card content — always good luck!
    document.getElementById('luckType').className = 'card-luck-type';
    document.getElementById('luckType').textContent = '🌸 โชคดี! 🌸';
    document.getElementById('resultEmoji').textContent = result.emoji;
    document.getElementById('resultMessage').textContent = result.message;
    document.getElementById('resultSub').textContent = result.sub;

    // Step 6: Flip card
    cardInner.classList.add('flipped');
    await sleep(1000);

    // Confetti celebration!
    await sleep(300);
    createConfetti(confettiContainer);

    history.unshift({
        emoji: result.emoji,
        message: result.message,
        type: '🌸 โชคดี'
    });

    updateHistory();

    const btn = document.getElementById('pullBtn');
    btn.disabled = false;
    isAnimating = false;
}

// ==========================================
// Modal Control
// ==========================================
function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

// ==========================================
// History
// ==========================================
function updateHistory() {
    const section = document.getElementById('historySection');
    const container = document.getElementById('historyCards');

    if (history.length === 0) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';
    container.innerHTML = '';

    history.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'history-item';
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <span class="h-emoji">${item.emoji}</span>
            <span class="h-msg">${item.message}</span>
            <span class="h-type">${item.type}</span>
        `;
        container.appendChild(card);
    });
}

// ==========================================
// Utility
// ==========================================
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ==========================================
// Initialize
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles();

    // Close modal on overlay click
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    });
});
