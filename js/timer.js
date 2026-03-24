function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    lastTickTime = Date.now();
    
    timerInterval = setInterval(() => {
        const now = Date.now();
        totalTimeSpent += (now - lastTickTime);
        lastTickTime = now;

        const h = Math.floor(totalTimeSpent / 3600000);
        const m = Math.floor((totalTimeSpent % 3600000) / 60000);
        const s = Math.floor((totalTimeSpent % 60000) / 1000);
        document.getElementById('timer').innerText = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        
        // Save progress periodically to store time
        if (Math.floor(totalTimeSpent / 1000) % 5 === 0) {
            saveProgress();
        }
    }, 1000);
}
