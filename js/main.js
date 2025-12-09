document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    if(yearSpan) yearSpan.textContent = new Date().getFullYear();

    const openGameBtn = document.getElementById('open-game-btn');
    const closeGameBtn = document.getElementById('close-game-btn');
    const modal = document.getElementById('game-modal');
    const startScreen = document.getElementById('start-screen');
    const gameOverScreen = document.getElementById('game-over-screen');
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    const gameArea = document.getElementById('game-area');
    const timeDisplay = document.getElementById('time-display');
    const scoreDisplay = document.getElementById('score-display');
    const finalScoreDisplay = document.getElementById('final-score');

    let score = 0;
    let timeLeft = 30;
    let gameInterval;
    let spawnInterval;
    let isPlaying = false;

    const pcTypes = [
        { type: 'simple', icon: 'fa-desktop', class: 'pc-simple', score: 10, chance: 0.6 },
        { type: 'medium', icon: 'fa-server', class: 'pc-medium', score: 30, chance: 0.3 },
        { type: 'gamer', icon: 'fa-computer', class: 'pc-gamer', score: 50, chance: 0.1 }
    ];

    function openModal() { modal.classList.add('open'); }
    function closeModal() {
        modal.classList.remove('open');
        stopGame();
        resetUI();
    }

    function resetUI() {
        startScreen.classList.add('active');
        gameOverScreen.classList.remove('active');
        gameArea.querySelectorAll('.computer-item, .score-popup').forEach(el => el.remove());
        score = 0;
        timeLeft = 30;
        updateStats();
    }

    function updateStats() {
        scoreDisplay.textContent = score;
        timeDisplay.textContent = timeLeft;
    }

    function startGame() {
        resetUI();
        startScreen.classList.remove('active');
        isPlaying = true;
        
        gameInterval = setInterval(() => {
            timeLeft--;
            updateStats();
            if(timeLeft <= 0) endGame();
        }, 1000);

        spawnInterval = setInterval(spawnComputer, 600);
        spawnComputer();
    }

    function stopGame() {
        clearInterval(gameInterval);
        clearInterval(spawnInterval);
        isPlaying = false;
    }

    function endGame() {
        stopGame();
        finalScoreDisplay.textContent = score;
        gameOverScreen.classList.add('active');
    }

    function spawnComputer() {
        if(!isPlaying) return;

        const rand = Math.random();
        let selectedType = pcTypes[0];
        
        if (rand > 0.9) selectedType = pcTypes[2]; 
        else if (rand > 0.6) selectedType = pcTypes[1];

        const el = document.createElement('i');
        el.className = `fa-solid ${selectedType.icon} computer-item ${selectedType.class}`;
        
        const maxX = gameArea.clientWidth - 50;
        const maxY = gameArea.clientHeight - 50;
        
        el.style.left = Math.random() * maxX + 'px';
        el.style.top = Math.random() * maxY + 'px';

        el.addEventListener('click', (e) => {
            e.stopPropagation();
            fixComputer(el, selectedType.score, e.clientX, e.clientY);
        });

        gameArea.appendChild(el);

        setTimeout(() => {
            if(el.parentNode) el.remove();
        }, 2000); 
    }

    function fixComputer(element, points, x, y) {
        score += points;
        scoreDisplay.textContent = score;
        
        const popup = document.createElement('span');
        popup.className = 'score-popup';
        popup.textContent = `+${points}`;
        
        const rect = gameArea.getBoundingClientRect();
        popup.style.left = (parseInt(element.style.left)) + 'px';
        popup.style.top = (parseInt(element.style.top)) + 'px';
        
        gameArea.appendChild(popup);
        element.remove();

        setTimeout(() => popup.remove(), 800);
    }

    openGameBtn.addEventListener('click', openModal);
    closeGameBtn.addEventListener('click', closeModal);
    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', startGame);
});