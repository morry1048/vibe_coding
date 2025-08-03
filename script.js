document.addEventListener('DOMContentLoaded', () => {
    const target = document.getElementById('target');
    const startBtn = document.getElementById('start-btn');
    const result = document.getElementById('result');
    const lastTimeElement = document.getElementById('last-time');
    const bestTimeElement = document.getElementById('best-time');
    
    let startTime;
    let timeoutId;
    let isPlaying = false;
    let bestTime = localStorage.getItem('bestTime') || Infinity;
    
    // ベストタイムを表示
    updateBestTimeDisplay();
    
    // スタートボタンのクリックイベント
    startBtn.addEventListener('click', startGame);
    
    // ターゲットのクリックイベント
    target.addEventListener('click', handleTargetClick);
    
    function startGame() {
        if (isPlaying) return;
        
        isPlaying = true;
        startBtn.disabled = true;
        result.textContent = '準備...';
        target.style.display = 'none';
        
        // 1〜3秒のランダムな時間後にターゲットを表示
        const delay = 1000 + Math.random() * 2000; // 1〜3秒
        
        timeoutId = setTimeout(() => {
            target.style.display = 'block';
            startTime = Date.now();
            result.textContent = 'クリックしてください！';
        }, delay);
    }
    
    function handleTargetClick() {
        if (!startTime) return;
        
        const reactionTime = Date.now() - startTime;
        result.textContent = `反応時間: ${reactionTime} ミリ秒`;
        lastTimeElement.textContent = reactionTime;
        
        // ベストタイムを更新
        if (reactionTime < bestTime) {
            bestTime = reactionTime;
            localStorage.setItem('bestTime', bestTime);
            updateBestTimeDisplay();
        }
        
        // ゲームをリセット
        resetGame();
    }
    
    function resetGame() {
        clearTimeout(timeoutId);
        target.style.display = 'none';
        startBtn.disabled = false;
        isPlaying = false;
        startTime = null;
    }
    
    function updateBestTimeDisplay() {
        bestTimeElement.textContent = bestTime === Infinity ? '-' : bestTime;
    }
    
    // ゲームエリア外をクリックした場合の処理
    document.getElementById('game-area').addEventListener('click', (e) => {
        if (isPlaying && e.target === document.getElementById('game-area')) {
            result.textContent = '早すぎました！もう一度試してください。';
            resetGame();
        }
    });
});
