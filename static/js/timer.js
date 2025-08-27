document.addEventListener('DOMContentLoaded', function () {
    let timer = null;
    let remaining = 25 * 60; // 25分
    const timerText = document.querySelector('.timer-text');
    const startBtn = document.querySelector('.start');
    const resetBtn = document.querySelector('.reset');
    const progressCircle = document.getElementById('progress-circle');
    const workStatus = document.getElementById('work-status');
    const doneCount = document.getElementById('done-count');
    const focusTime = document.getElementById('focus-time');

    // 円グラフの全長
    const CIRCLE_LENGTH = 2 * Math.PI * 80; // r=80

    // 進捗データ
    let completedCount = 0;
    let totalFocusSec = 0;
    let isWorking = true;

    // 進捗データ取得
    function fetchProgress() {
        fetch('/api/progress')
            .then(res => res.json())
            .then(data => {
                completedCount = data.completed_count || 0;
                totalFocusSec = data.total_focus_sec || 0;
                updateProgressUI();
            });
    }

    // 進捗データ保存
    function saveProgress() {
        fetch('/api/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                completed_count: completedCount,
                total_focus_sec: totalFocusSec
            })
        });
    }

    function updateDisplay() {
        const min = String(Math.floor(remaining / 60)).padStart(2, '0');
        const sec = String(remaining % 60).padStart(2, '0');
        timerText.textContent = `${min}:${sec}`;
        // 円グラフ進捗
        const percent = 1 - (remaining / (25 * 60));
        progressCircle.setAttribute('stroke-dashoffset', CIRCLE_LENGTH * (1 - percent));
    }

    function updateProgressUI() {
        doneCount.textContent = completedCount;
        const h = Math.floor(totalFocusSec / 3600);
        const m = Math.floor((totalFocusSec % 3600) / 60);
        focusTime.textContent = `${h > 0 ? h + '時間' : ''}${m}分`;
    }

    function updateStatusUI() {
        workStatus.textContent = isWorking ? '作業中' : '休憩中';
    }

    function tick() {
        if (remaining > 0) {
            remaining--;
            updateDisplay();
        } else {
            clearInterval(timer);
            timer = null;
            startBtn.disabled = false;
            // 完了時: 進捗加算・状態切替
            completedCount++;
            totalFocusSec += 25 * 60;
            isWorking = !isWorking;
            updateProgressUI();
            updateStatusUI();
            saveProgress();
        }
    }

    startBtn.addEventListener('click', function () {
        if (!timer) {
            timer = setInterval(tick, 1000);
            startBtn.disabled = true;
        }
    });

    resetBtn.addEventListener('click', function () {
        clearInterval(timer);
        timer = null;
        remaining = 25 * 60;
        updateDisplay();
        startBtn.disabled = false;
        // リセット時: 状態も作業中に
        isWorking = true;
        updateStatusUI();
        saveProgress();
    });

    updateDisplay();
    updateStatusUI();
    fetchProgress();
});
