async function init() {
    loadEdition('2025');
}

async function loadEdition(year) {
    currentEditionYear = year;
    document.getElementById('question-content').innerHTML = `
        <div class="flex flex-col items-center justify-center h-64 text-slate-400">
            <i class="fas fa-circle-notch fa-spin text-4xl text-blue-500 mb-4"></i>
            <p>A carregar base de dados de ${year}...</p>
        </div>
    `;
    document.getElementById('question-content').classList.remove('hidden');
    document.getElementById('error-container').classList.add('hidden');
    
    currentIndex = 0;
    userAnswers = {};
    totalTimeSpent = 0;
    if (timerInterval) clearInterval(timerInterval);

    try {
        const response = await fetch(`enem_${year}_data.json`);
        if (!response.ok) throw new Error("Ficheiro não encontrado");
        const data = await response.json();
        setupSimulated(data);
    } catch (error) {
        console.warn(`Falha ao carregar enem_${year}_data.json`, error);
        showErrorState();
    }
}

function showErrorState() {
    document.getElementById('question-content').classList.add('hidden');
    document.getElementById('error-container').classList.remove('hidden');
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            setupSimulated(data);
            document.getElementById('error-container').classList.add('hidden');
            document.getElementById('question-content').classList.remove('hidden');
        } catch (err) {
            alert("Erro ao ler o ficheiro JSON. Verifica a estrutura.");
        }
    };
    reader.readAsText(file);
}

function setupSimulated(data) {
    allData = data;
    const totalQ = allData.questoes.length;
    document.getElementById('total-questions-display').innerText = totalQ;
    
    // Configura UI dinâmica
    document.getElementById('sidebar-title').innerText = `ENEM ${currentEditionYear}`;
    document.getElementById('sidebar-subtitle').innerText = `Simulado ${totalQ} Questões`;
    
    // Configura e Restaura do cache
    loadProgress(); 
    renderNavGrid();
    renderQuestion();
    startTimer();
    updateProgress();
}

function changeQuestion(delta) {
    currentIndex += delta;
    if (currentIndex < 0) currentIndex = 0;
    if (currentIndex >= allData.questoes.length) currentIndex = allData.questoes.length - 1;
    saveProgress();
    renderQuestion();
}

function jumpToQuestion(index) {
    currentIndex = index;
    saveProgress();
    renderQuestion();
}

function updateProgress() {
    const total = allData.questoes.length;
    const answered = Object.keys(userAnswers).length;
    const perc = (answered / total) * 100;
    document.getElementById('progress-bar').style.width = `${perc}%`;
}

window.onload = init;
