let allData = null;
let currentIndex = 0;
let userAnswers = {};
let totalTimeSpent = 0;
let lastTickTime = 0;
let timerInterval;
let currentEditionYear = '2025';

function saveProgress() {
    const progress = {
        userAnswers,
        currentIndex,
        totalTimeSpent
    };
    localStorage.setItem(`enem_progress_${currentEditionYear}`, JSON.stringify(progress));
}

function loadProgress() {
    const saved = localStorage.getItem(`enem_progress_${currentEditionYear}`);
    if (saved) {
        try {
            const progress = JSON.parse(saved);
            userAnswers = progress.userAnswers || {};
            currentIndex = progress.currentIndex || 0;
            totalTimeSpent = progress.totalTimeSpent || 0;
        } catch (e) {
            console.error("Erro ao ler progresso", e);
        }
    }
}

function clearProgress() {
    if (confirm(`Tem certeza que deseja apagar todo o seu progresso da Edição ${currentEditionYear}? Tudo será perdido.`)) {
        localStorage.removeItem(`enem_progress_${currentEditionYear}`);
        loadEdition(currentEditionYear);
    }
}
