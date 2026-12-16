const starsContainer = document.getElementById('stars-container');

function createStars() {
    if (!starsContainer) return;
    starsContainer.innerHTML = '';
    const starCount = window.innerWidth < 600 ? 65 : 110;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        const size = Math.random() * 2.8 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;

        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 4;
        star.style.setProperty('--duration', `${duration}s`);
        star.style.animationDelay = `${delay}s`;

        starsContainer.appendChild(star);
    }
}
createStars();

// شريط علوي متحرك من الأقمار والنجوم
const topCelestialTrack = document.getElementById('top-celestial-track');

function initTopCelestialRibbon() {
    if (!topCelestialTrack) return;

    const pattern = [
        { glyph: '🌙', color: '#fde047', glow: 'rgba(253, 224, 71, 0.55)', size: 13 },
        { glyph: '✦', color: '#7dd3fc', glow: 'rgba(125, 211, 252, 0.55)', size: 11 },
        { glyph: '★', color: '#c4b5fd', glow: 'rgba(196, 181, 253, 0.55)', size: 12 },
        { glyph: '✧', color: '#f8fafc', glow: 'rgba(248, 250, 252, 0.5)', size: 10 },
        { glyph: '☽', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.55)', size: 13 },
        { glyph: '✦', color: '#fde047', glow: 'rgba(253, 224, 71, 0.5)', size: 11 },
        { glyph: '★', color: '#7dd3fc', glow: 'rgba(125, 211, 252, 0.55)', size: 12 },
        { glyph: '✧', color: '#c4b5fd', glow: 'rgba(196, 181, 253, 0.5)', size: 10 }
    ];

    topCelestialTrack.innerHTML = '';
    const repeats = 4;

    for (let r = 0; r < repeats; r++) {
        pattern.forEach((item, idx) => {
            const span = document.createElement('span');
            span.className = 'celestial-glyph';
            span.textContent = item.glyph;
            span.style.setProperty('--g-color', item.color);
            span.style.setProperty('--g-glow', item.glow);
            span.style.setProperty('--g-size', `${item.size}px`);
            span.style.setProperty('--g-delay', `${((r * pattern.length + idx) * 0.22).toFixed(2)}s`);
            topCelestialTrack.appendChild(span);
        });
    }
}
initTopCelestialRibbon();

// شهاب خفيف نادر يظهر كل فترة طويلة في الخلفية
function spawnRareShootingStar() {
    if (!starsContainer) return;
    const meteor = document.createElement('span');
    meteor.classList.add('shooting-star');
    meteor.style.top = `${Math.round(Math.random() * 34 + 6)}%`;
    meteor.style.left = `${Math.round(Math.random() * 45 + 48)}%`;
    starsContainer.appendChild(meteor);

    setTimeout(() => {
        meteor.remove();
    }, 1600);
}

setInterval(() => {
    if (!document.hidden) {
        spawnRareShootingStar();
    }
}, 8500);

// تأثير احتفالي (قصاصات ونجوم لامعة) عند وصول العداد للصفر أو عند المعاينة
const celebrationLayer = document.getElementById('celebration-layer');
const previewCelebrationBtn = document.getElementById('preview-celebration-btn');
let hasTriggeredTargetCelebration = false;

function triggerCelebration(burstCount = 34) {
    if (!celebrationLayer) return;
    const glyphs = ['✦', '✧', '★', '✨', '💙', '🎉'];
    const colors = ['#7dd3fc', '#38bdf8', '#c4b5fd', '#fde047', '#f472b6'];

    for (let i = 0; i < burstCount; i++) {
        const piece = document.createElement('span');
        piece.classList.add('celebration-piece');
        piece.textContent = glyphs[i % glyphs.length];

        const leftPos = Math.random() * 100;
        const size = Math.round(Math.random() * 9 + 12);
        const driftX = Math.round((Math.random() - 0.5) * 110);
        const spinDeg = Math.round((Math.random() - 0.5) * 620);
        const duration = Math.round(Math.random() * 1400 + 2400);
        const delay = Math.round(Math.random() * 550);

        piece.style.left = `${leftPos}%`;
        piece.style.fontSize = `${size}px`;
        piece.style.color = colors[i % colors.length];
        piece.style.setProperty('--drift-x', `${driftX}px`);
        piece.style.setProperty('--spin-deg', `${spinDeg}deg`);
        piece.style.setProperty('--fall-duration', `${duration}ms`);
        piece.style.animationDelay = `${delay}ms`;

        celebrationLayer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, duration + delay + 120);
    }
}

if (previewCelebrationBtn) {
    previewCelebrationBtn.addEventListener('click', () => {
        triggerCelebration(32);
    });
}

// أنيميشن بلالين ونجوم وأقمار عند فتح صفحة الرسالة
const letterSkyLayer = document.getElementById('letter-sky-layer');

function triggerLetterSkyAnimation() {
    if (!letterSkyLayer) return;
    letterSkyLayer.innerHTML = '';

    const skyItems = [
        { glyph: '🎈', glow: 'rgba(56, 189, 248, 0.55)' },
        { glyph: '🎈', glow: 'rgba(244, 114, 182, 0.55)' },
        { glyph: '🎈', glow: 'rgba(196, 181, 253, 0.55)' },
        { glyph: '🌙', glow: 'rgba(253, 224, 71, 0.6)' },
        { glyph: '✦', glow: 'rgba(125, 211, 252, 0.65)' },
        { glyph: '✧', glow: 'rgba(253, 224, 71, 0.6)' },
        { glyph: '★', glow: 'rgba(196, 181, 253, 0.6)' }
    ];

    const totalItems = 18;
    for (let i = 0; i < totalItems; i++) {
        const picked = skyItems[i % skyItems.length];
        const el = document.createElement('span');
        el.classList.add('letter-sky-item');
        el.textContent = picked.glyph;

        const leftPos = Math.round(Math.random() * 90 + 5);
        const fontSize = picked.glyph === '🎈'
            ? Math.round(Math.random() * 8 + 20)
            : Math.round(Math.random() * 7 + 15);
        const swayX = Math.round((Math.random() - 0.5) * 76);
        const startRot = Math.round((Math.random() - 0.5) * 18);
        const endRot = startRot + Math.round((Math.random() - 0.5) * 26);
        const duration = Math.round(Math.random() * 900 + 2300);
        const delay = Math.round(i * 75 + Math.random() * 140);

        el.style.left = `${leftPos}%`;
        el.style.fontSize = `${fontSize}px`;
        el.style.setProperty('--sway-x', `${swayX}px`);
        el.style.setProperty('--start-rot', `${startRot}deg`);
        el.style.setProperty('--end-rot', `${endRot}deg`);
        el.style.setProperty('--rise-duration', `${duration}ms`);
        el.style.setProperty('--item-glow', picked.glow);
        el.style.animationDelay = `${delay}ms`;

        letterSkyLayer.appendChild(el);

        setTimeout(() => {
            el.remove();
        }, duration + delay + 120);
    }
}

// الغلاف الخارجي والباسورد (فتح تلقائي بعد 3 ثوانٍ)
const passwordScreen = document.getElementById('password-screen');
const passwordInput = document.getElementById('password-input');
const unlockBtn = document.getElementById('unlock-btn');
const errorMsg = document.getElementById('error-msg');
const outerCover = document.getElementById('outer-cover');
const coverProgressBar = document.getElementById('cover-progress-bar');
const coverCountdownText = document.getElementById('cover-countdown-text');
const mainContent = document.getElementById('main-content');
const lockBox = document.querySelector('.lock-box');

const CORRECT_PASS = "2008";
let coverAutoOpenTimer = null;
let coverCountdownInterval = null;

function clearCoverTimers() {
    if (coverAutoOpenTimer !== null) {
        clearTimeout(coverAutoOpenTimer);
        coverAutoOpenTimer = null;
    }
    if (coverCountdownInterval !== null) {
        clearInterval(coverCountdownInterval);
        coverCountdownInterval = null;
    }
}

function enterBookFromCover() {
    clearCoverTimers();
    if (outerCover) {
        outerCover.classList.add('fade-out');
        setTimeout(() => {
            outerCover.classList.add('hidden');
            outerCover.classList.remove('fade-out');
            if (mainContent) mainContent.classList.remove('hidden');
            playAudio();
        }, 500);
    } else if (mainContent) {
        mainContent.classList.remove('hidden');
        playAudio();
    }
}

function showOuterCover() {
    clearCoverTimers();
    if (!outerCover) {
        if (mainContent) mainContent.classList.remove('hidden');
        playAudio();
        return;
    }

    outerCover.classList.remove('hidden');
    outerCover.classList.remove('fade-out');

    if (coverProgressBar) {
        coverProgressBar.classList.remove('running');
        void coverProgressBar.offsetWidth;
        requestAnimationFrame(() => {
            coverProgressBar.classList.add('running');
        });
    }

    let remaining = 3;
    if (coverCountdownText) {
        coverCountdownText.textContent = `جاري الفتح تلقائياً خلال ${remaining} ثوانٍ...`;
    }

    coverCountdownInterval = setInterval(() => {
        remaining -= 1;
        if (remaining > 0 && coverCountdownText) {
            coverCountdownText.textContent = `جاري الفتح تلقائياً خلال ${remaining} ${remaining === 1 ? 'ثانية' : 'ثوانٍ'}...`;
        } else if (coverCountdownText) {
            coverCountdownText.textContent = 'جاري الفتح الآن...';
        }
    }, 1000);

    coverAutoOpenTimer = setTimeout(() => {
        enterBookFromCover();
    }, 3000);
}

function checkPassword() {
    if (!passwordInput) return;
    if (passwordInput.value.trim() === CORRECT_PASS) {
        if (passwordScreen) passwordScreen.classList.add('fade-out');
        setTimeout(() => {
            if (passwordScreen) passwordScreen.style.display = 'none';
            showOuterCover();
        }, 550);
    } else {
        if (errorMsg) errorMsg.textContent = "الباسورد غلط.. جربي تاني 😅";
        if (lockBox) {
            lockBox.classList.remove('shake');
            void lockBox.offsetWidth;
            lockBox.classList.add('shake');
        }
        passwordInput.value = "";
    }
}

if (unlockBtn) unlockBtn.addEventListener('click', checkPassword);
if (passwordInput) {
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPassword();
    });
}

// أشكال تتبع حركة الماوس تتماشى مع الصفحة الحالية
const cursorShapesLayer = document.getElementById('cursor-shapes-layer');
let lastShapeTime = 0;
let activeShapesCount = 0;
const MAX_CURSOR_SHAPES = 36;

const pageShapeThemes = {
    cover: {
        symbols: ['✦', '✧', '☾', '•'],
        color: '#7dd3fc',
        glow: 'rgba(56, 189, 248, 0.55)'
    },
    0: {
        symbols: ['✦', '✧', '⏳', '•'],
        color: '#38bdf8',
        glow: 'rgba(56, 189, 248, 0.55)'
    },
    1: {
        symbols: ['♥', '✦', '♪', '•'],
        color: '#f472b6',
        glow: 'rgba(244, 114, 182, 0.55)'
    },
    2: {
        symbols: ['❖', '✦', '◦', '•'],
        color: '#93c5fd',
        glow: 'rgba(147, 197, 253, 0.55)'
    },
    3: {
        symbols: ['★', '✦', '✧', '•'],
        color: '#fde047',
        glow: 'rgba(253, 224, 71, 0.55)'
    }
};

function getCurrentShapeTheme() {
    if (outerCover && !outerCover.classList.contains('hidden')) {
        return pageShapeThemes.cover;
    }
    return pageShapeThemes[currentPage] || pageShapeThemes[0];
}

function spawnCursorShape(x, y) {
    if (!cursorShapesLayer || activeShapesCount >= MAX_CURSOR_SHAPES) return;
    const now = performance.now();
    if (now - lastShapeTime < 42) return;
    lastShapeTime = now;

    const theme = getCurrentShapeTheme();
    const symbol = theme.symbols[Math.floor(Math.random() * theme.symbols.length)];

    const shape = document.createElement('span');
    shape.className = 'cursor-shape';
    shape.textContent = symbol;

    const size = Math.round(Math.random() * 7 + 12);
    const dx = Math.round((Math.random() - 0.5) * 34);
    const dy = Math.round(-18 - Math.random() * 24);
    const rot = Math.round((Math.random() - 0.5) * 70);
    const life = Math.round(Math.random() * 250 + 700);

    shape.style.left = `${x}px`;
    shape.style.top = `${y}px`;
    shape.style.fontSize = `${size}px`;
    shape.style.color = theme.color;
    shape.style.setProperty('--dx', `${dx}px`);
    shape.style.setProperty('--dy', `${dy}px`);
    shape.style.setProperty('--rot', `${rot}deg`);
    shape.style.setProperty('--life', `${life}ms`);
    shape.style.setProperty('--shape-glow', theme.glow);

    activeShapesCount++;
    cursorShapesLayer.appendChild(shape);

    setTimeout(() => {
        shape.remove();
        activeShapesCount = Math.max(0, activeShapesCount - 1);
    }, life + 40);
}

window.addEventListener('mousemove', (e) => {
    spawnCursorShape(e.clientX, e.clientY);
}, { passive: true });

// ظهور نص الرسالة كأنه بيتكتب (Typewriter حرف بحرف) + مؤشر تقدم القراءة
const typewriterLines = document.querySelectorAll('.typewriter-line');
const messageBox = document.getElementById('message-box');
const revealAllBtn = document.getElementById('reveal-all-btn');
const readingProgressBar = document.getElementById('reading-progress-bar');
const readingProgressPercent = document.getElementById('reading-progress-percent');

let typeTimerId = null;
let isTypingActive = false;

function updateReadingProgress() {
    if (!messageBox) return;
    const maxScroll = messageBox.scrollHeight - messageBox.clientHeight;
    let pct = 0;

    if (maxScroll <= 4) {
        pct = 100;
    } else {
        pct = Math.round(Math.min(Math.max(messageBox.scrollTop / maxScroll, 0), 1) * 100);
    }

    if (readingProgressBar) {
        readingProgressBar.style.width = `${pct}%`;
    }
    if (readingProgressPercent) {
        readingProgressPercent.textContent = `${pct}%`;
    }
}

if (messageBox) {
    messageBox.addEventListener('scroll', updateReadingProgress, { passive: true });
}

function stopTypewriter() {
    isTypingActive = false;
    if (typeTimerId !== null) {
        clearTimeout(typeTimerId);
        typeTimerId = null;
    }
    typewriterLines.forEach((line) => line.classList.remove('typing-active'));
}

function formatLineContent(el, text) {
    if (text.includes('مرتاحة')) {
        const parts = text.split('مرتاحة');
        el.textContent = '';
        el.appendChild(document.createTextNode(parts[0]));
        const span = document.createElement('span');
        span.className = 'arabic-inline';
        span.textContent = 'مرتاحة';
        el.appendChild(span);
        if (parts[1]) {
            el.appendChild(document.createTextNode(parts[1]));
        }
    } else {
        el.textContent = text;
    }
}

function showFullMessageImmediately() {
    stopTypewriter();
    typewriterLines.forEach((line) => {
        const fullText = line.getAttribute('data-text') || '';
        formatLineContent(line, fullText);
    });
    updateReadingProgress();
}

function startTypewriterMessage() {
    stopTypewriter();
    isTypingActive = true;

    typewriterLines.forEach((line) => {
        line.textContent = '';
        line.classList.remove('typing-active');
    });

    if (messageBox) {
        messageBox.scrollTop = 0;
    }
    updateReadingProgress();

    let lineIdx = 0;
    let charIdx = 0;

    function typeStep() {
        if (!isTypingActive) return;

        if (lineIdx >= typewriterLines.length) {
            stopTypewriter();
            updateReadingProgress();
            return;
        }

        const currentLine = typewriterLines[lineIdx];
        const fullText = currentLine.getAttribute('data-text') || '';

        typewriterLines.forEach((l, i) => {
            l.classList.toggle('typing-active', i === lineIdx);
        });

        if (charIdx <= fullText.length) {
            const partialText = fullText.slice(0, charIdx);
            formatLineContent(currentLine, partialText);

            if (messageBox) {
                const distanceToBottom = messageBox.scrollHeight - (messageBox.scrollTop + messageBox.clientHeight);
                if (distanceToBottom < 120) {
                    messageBox.scrollTop = messageBox.scrollHeight;
                }
            }
            updateReadingProgress();

            const currentChar = fullText[charIdx - 1] || '';
            charIdx++;

            let delay = 22;
            if (currentChar === '.' || currentChar === '!' || currentChar === '؟') {
                delay = 220;
            } else if (currentChar === ',' || currentChar === '،') {
                delay = 110;
            } else if (currentChar === ' ') {
                delay = 16;
            }

            typeTimerId = setTimeout(typeStep, delay);
        } else {
            lineIdx++;
            charIdx = 0;
            typeTimerId = setTimeout(typeStep, 380);
        }
    }

    typeTimerId = setTimeout(typeStep, 220);
}

if (revealAllBtn) {
    revealAllBtn.addEventListener('click', showFullMessageImmediately);
}

// العداد التنازلي ليوم 25 ديسمبر 2026 + العداد منذ يوم الاتفاق 25 / 12 / 2023
const targetDate = new Date("December 25, 2026 00:00:00").getTime();
const agreementDate = new Date("December 25, 2023 00:00:00").getTime();

function isCountdownFinished() {
    return (targetDate - Date.now()) <= 0;
}

// التنقل بين الصفحات وأزرار بأسماء الصفحات (مقفل لحين انتهاء العداد)
let currentPage = 0;
const pages = document.querySelectorAll('.page');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const pageTitles = Array.from(pages).map((p, idx) => p.getAttribute('data-title') || `صفحة ${idx + 1}`);

function updateNavLabels() {
    const unlocked = isCountdownFinished();

    if (prevBtn) {
        const prevTextEl = prevBtn.querySelector('.btn-page-text');
        if (!unlocked) {
            prevBtn.disabled = true;
            prevBtn.classList.add('countdown-locked');
            if (prevTextEl) prevTextEl.textContent = 'مغلق مؤقتاً';
        } else {
            prevBtn.classList.remove('countdown-locked');
            if (currentPage > 0) {
                prevBtn.disabled = false;
                if (prevTextEl) prevTextEl.textContent = pageTitles[currentPage - 1];
            } else {
                prevBtn.disabled = true;
                if (prevTextEl) prevTextEl.textContent = pageTitles[0];
            }
        }
    }

    if (nextBtn) {
        if (!unlocked) {
            nextBtn.disabled = true;
            nextBtn.classList.remove('primary-nav');
            nextBtn.classList.add('countdown-locked');
            nextBtn.innerHTML = `<span class="btn-page-text">ينتظر انتهاء العداد</span> <i class="fas fa-lock"></i>`;
        } else {
            nextBtn.disabled = false;
            nextBtn.classList.remove('countdown-locked');
            if (currentPage < pages.length - 1) {
                nextBtn.classList.add('primary-nav');
                nextBtn.innerHTML = `<span class="btn-page-text">${pageTitles[currentPage + 1]}</span> <i class="fas fa-chevron-left"></i>`;
            } else {
                nextBtn.classList.remove('primary-nav');
                nextBtn.innerHTML = `<span class="btn-page-text">${pageTitles[0]}</span> <i class="fas fa-redo"></i>`;
            }
        }
    }

    dots.forEach((dot) => {
        dot.style.pointerEvents = unlocked ? 'auto' : 'none';
        dot.style.opacity = unlocked ? '1' : '0.45';
    });
}

function handlePageEnter(pageIndex) {
    if (pageIndex === 1) {
        triggerLetterSkyAnimation();
        startTypewriterMessage();
    } else {
        stopTypewriter();
    }
}

function updatePages() {
    pages.forEach((page, index) => {
        page.classList.toggle('active', index === currentPage);
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentPage);
    });

    updateNavLabels();
    handlePageEnter(currentPage);
}

function goToPage(index) {
    if (!isCountdownFinished()) return;
    if (index >= 0 && index < pages.length) {
        currentPage = index;
        updatePages();
    }
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (!isCountdownFinished()) return;
        if (currentPage > 0) {
            currentPage--;
            updatePages();
        }
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (!isCountdownFinished()) return;
        if (currentPage < pages.length - 1) {
            currentPage++;
            updatePages();
        } else {
            currentPage = 0;
            updatePages();
        }
    });
}

let touchStartX = 0;
let touchEndX = 0;
const pagesWrapper = document.getElementById('pages-wrapper');

if (pagesWrapper) {
    pagesWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    pagesWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    if (!isCountdownFinished()) return;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 55) {
        if (diff > 0 && currentPage < pages.length - 1) {
            currentPage++;
            updatePages();
        } else if (diff < 0 && currentPage > 0) {
            currentPage--;
            updatePages();
        }
    }
}

function updateTimers() {
    const now = new Date().getTime();

    // 1) العداد التنازلي
    const countdownEl = document.getElementById('countdown');
    const distance = targetDate - now;

    if (distance <= 0) {
        if (countdownEl) {
            countdownEl.innerHTML = `
                <div class="glass-card" style="grid-column: span 4; padding: 14px; color: #7dd3fc; font-weight: bold; font-size: 0.9rem;">
                    🎉 النهاردة كملنا 4 سنين سوا يا ملك! كل سنة وانتي طيبة ❤️
                </div>
            `;
        }
        if (!hasTriggeredTargetCelebration) {
            hasTriggeredTargetCelebration = true;
            triggerCelebration(45);
        }
    } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // مزامنة حالة أزرار الانتقال مع حالة العداد في كل ثانية
    updateNavLabels();

    // 2) عداد منذ أول يوم اتفقنا عليه (25 / 12 / 2023)
    const elapsed = Math.max(0, now - agreementDate);
    const sinceDays = Math.floor(elapsed / (1000 * 60 * 60 * 24));
    const sinceHours = Math.floor((elapsed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const sinceMinutes = Math.floor((elapsed % (1000 * 60 * 60)) / (1000 * 60));
    const sinceSeconds = Math.floor((elapsed % (1000 * 60)) / 1000);

    const sinceDaysEl = document.getElementById('since-days');
    const sinceHoursEl = document.getElementById('since-hours');
    const sinceMinutesEl = document.getElementById('since-minutes');
    const sinceSecondsEl = document.getElementById('since-seconds');

    if (sinceDaysEl) sinceDaysEl.textContent = String(sinceDays).padStart(2, '0');
    if (sinceHoursEl) sinceHoursEl.textContent = String(sinceHours).padStart(2, '0');
    if (sinceMinutesEl) sinceMinutesEl.textContent = String(sinceMinutes).padStart(2, '0');
    if (sinceSecondsEl) sinceSecondsEl.textContent = String(sinceSeconds).padStart(2, '0');
}

setInterval(updateTimers, 1000);
updateTimers();

// مشغل الموسيقى والتوهج
const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const albumCover = document.getElementById('album-cover');
const playerCard = document.getElementById('player-card');

const audioStatusEl = document.createElement('div');
audioStatusEl.id = 'audio-status';
audioStatusEl.style.fontSize = '0.72rem';
audioStatusEl.style.color = '#fb7185';
audioStatusEl.style.marginTop = '4px';
audioStatusEl.style.display = 'none';
if (playerCard && playerCard.parentElement) {
    playerCard.parentElement.appendChild(audioStatusEl);
}

const candidateSources = [
    audio ? audio.getAttribute('src') : null,
    'Albumaty.Com.Elissa.Awakher_Al_Shita.mp3',
    'Albumaty.Com.Elissa.Awakher_Al_Shita.mp3.mp3'
].filter(Boolean);

let sourceIndex = 0;

function showAudioError(msg) {
    console.error('[Audio Player Error]:', msg);
    if (audioStatusEl) {
        audioStatusEl.textContent = msg;
        audioStatusEl.style.display = 'block';
    }
}

function clearAudioError() {
    if (audioStatusEl) {
        audioStatusEl.textContent = '';
        audioStatusEl.style.display = 'none';
    }
}

function tryNextAudioSource() {
    sourceIndex++;
    if (sourceIndex < candidateSources.length && audio) {
        audio.src = candidateSources[sourceIndex];
        audio.load();
    } else {
        showAudioError('تعذر العثور على ملف الصوت أو تشغيله في هذا المتصفح.');
    }
}

if (audio) {
    audio.addEventListener('error', () => {
        tryNextAudioSource();
    });

    audio.addEventListener('loadedmetadata', () => {
        clearAudioError();
        if (audio.duration && Number.isFinite(audio.duration) && durationEl) {
            durationEl.textContent = formatTime(audio.duration);
        }
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration && Number.isFinite(audio.duration)) {
            const progressPercent = (audio.currentTime / audio.duration) * 100;
            if (progressBar) progressBar.style.width = `${progressPercent}%`;
            if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
            if (durationEl) durationEl.textContent = formatTime(audio.duration);
        }
    });

    audio.addEventListener('play', () => {
        clearAudioError();
        document.body.classList.add('playing');
        if (playIcon) {
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
        }
    });

    audio.addEventListener('pause', () => {
        document.body.classList.remove('playing');
        if (playIcon) {
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
        }
    });
}

async function playAudio() {
    if (!audio) return;
    try {
        if (audio.readyState === 0) {
            audio.load();
        }
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            await playPromise;
        }
        clearAudioError();
    } catch (err) {
        if (err && err.name === 'NotSupportedError') {
            tryNextAudioSource();
        } else {
            showAudioError('اضغط زر التشغيل مجدداً أو تأكد من صوت الجهاز والمتصفح.');
        }
    }
}

function pauseAudio() {
    if (!audio) return;
    audio.pause();
}

if (playBtn) {
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!audio) return;
        if (audio.paused) {
            playAudio();
        } else {
            pauseAudio();
        }
    });
}

if (progressContainer) {
    progressContainer.addEventListener('click', (e) => {
        if (!audio || !audio.duration || !Number.isFinite(audio.duration)) return;
        const rect = progressContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const ratio = Math.min(Math.max(clickX / rect.width, 0), 1);
        audio.currentTime = ratio * audio.duration;
    });
}

function formatTime(sec) {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function extractGlowColor() {
    if (!albumCover) return;
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 50;
        canvas.height = 50;
        ctx.drawImage(albumCover, 0, 0, 50, 50);
        const data = ctx.getImageData(0, 0, 50, 50).data;

        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 16) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
            count++;
        }
        r = Math.floor(r / count);
        g = Math.floor(g / count);
        b = Math.floor(b / count);

        document.documentElement.style.setProperty('--glow-color', `rgba(${r}, ${g}, ${b}, 0.55)`);
    } catch (e) {}
}

if (albumCover) {
    if (albumCover.complete) {
        extractGlowColor();
    } else {
        albumCover.addEventListener('load', extractGlowColor);
    }
}

// معرض الصور المكبر مع السحب بالصابع (Swipe)
const photoList = [
    'ph1.jpeg',
    'ph2.jpeg',
    'ph3.jpeg',
    'ph4.jpeg',
    'ph5.jpeg',
    'ph6.jpeg'
];
let activePhotoIndex = 0;

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxStage = document.getElementById('lightbox-stage');

function setLightboxSourceWithFallback(imgEl, filename) {
    if (!imgEl) return;
    const baseName = filename.replace(/\.(jpeg|jpg)$/i, '');
    const candidates = filename.toLowerCase().endsWith('.jpeg')
        ? [`${baseName}.jpeg`, `${baseName}.jpg`]
        : [`${baseName}.jpg`, `${baseName}.jpeg`];

    let attempt = 0;
    imgEl.onerror = () => {
        attempt += 1;
        if (attempt < candidates.length) {
            imgEl.src = candidates[attempt];
        } else {
            imgEl.onerror = null;
        }
    };
    imgEl.src = candidates[0];
}

function renderLightboxPhoto(direction = 0) {
    if (!lightboxImg) return;
    lightboxImg.style.opacity = '0.25';
    lightboxImg.style.transform = direction ? `translateX(${direction * 24}px) scale(0.97)` : 'scale(0.96)';

    setTimeout(() => {
        setLightboxSourceWithFallback(lightboxImg, photoList[activePhotoIndex]);
        if (lightboxCounter) {
            lightboxCounter.textContent = `${activePhotoIndex + 1} / ${photoList.length}`;
        }
        lightboxImg.style.opacity = '1';
        lightboxImg.style.transform = 'translateX(0) scale(1)';
    }, 90);
}

function openLightbox(index = 0) {
    activePhotoIndex = Math.max(0, Math.min(index, photoList.length - 1));
    if (lightbox && lightboxImg) {
        setLightboxSourceWithFallback(lightboxImg, photoList[activePhotoIndex]);
        if (lightboxCounter) {
            lightboxCounter.textContent = `${activePhotoIndex + 1} / ${photoList.length}`;
        }
        lightbox.classList.add('active');
    }
}

function closeLightbox() {
    if (lightbox) lightbox.classList.remove('active');
}

function nextPhoto(event) {
    if (event) event.stopPropagation();
    activePhotoIndex = (activePhotoIndex + 1) % photoList.length;
    renderLightboxPhoto(-1);
}

function prevPhoto(event) {
    if (event) event.stopPropagation();
    activePhotoIndex = (activePhotoIndex - 1 + photoList.length) % photoList.length;
    renderLightboxPhoto(1);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

let lbStartX = 0;
let lbEndX = 0;

if (lightboxStage) {
    lightboxStage.addEventListener('touchstart', (e) => {
        lbStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxStage.addEventListener('touchend', (e) => {
        lbEndX = e.changedTouches[0].screenX;
        const diff = lbEndX - lbStartX;
        if (Math.abs(diff) > 45) {
            if (diff > 0) {
                nextPhoto();
            } else {
                prevPhoto();
            }
        }
    }, { passive: true });
}