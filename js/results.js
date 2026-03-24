function showResults() {
    clearInterval(timerInterval);
    const overlay = document.getElementById('results-overlay');
    overlay.classList.remove('hidden');

    const stats = { correct: 0, byCategory: {}, bySubject: {} };

    allData.questoes.forEach(q => {
        const cat = q.disciplina || "Geral";
        const sub = `${q.disciplina || "Geral"} - ${q.assunto || "Simulado"}`;

        let correctLetter = null;
        if (q.alternatives) {
            Object.values(q.alternatives).forEach(a => {
                if (a.correct) correctLetter = a.alternative;
            });
        } else if (q.resposta_correta) {
            correctLetter = q.resposta_correta;
        }

        if (!stats.byCategory[cat]) stats.byCategory[cat] = { correct: 0, total: 0 };
        if (!stats.bySubject[sub]) stats.bySubject[sub] = { correct: 0, total: 0 };

        stats.byCategory[cat].total++;
        stats.bySubject[sub].total++;

        if (userAnswers[q.number] === correctLetter) {
            stats.correct++;
            stats.byCategory[cat].correct++;
            stats.bySubject[sub].correct++;
        }
    });

    document.getElementById('score-total').innerText = `${stats.correct} / ${allData.questoes.length}`;
    document.getElementById('score-percent').innerText = `${((stats.correct / allData.questoes.length) * 100).toFixed(1)}%`;
    document.getElementById('score-time').innerText = document.getElementById('timer').innerText;

    const catContainer = document.getElementById('category-stats');
    catContainer.innerHTML = '';
    Object.entries(stats.byCategory).forEach(([name, data]) => {
        const perc = (data.correct / data.total) * 100;
        catContainer.innerHTML += `
            <div class="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div class="flex justify-between mb-2">
                    <span class="font-bold text-slate-700 text-sm">${name}</span>
                    <span class="text-xs font-bold text-blue-600">${perc.toFixed(0)}%</span>
                </div>
                <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-blue-500" style="width: ${perc}%"></div>
                </div>
                <div class="mt-2 text-[10px] text-slate-400 font-bold uppercase">${data.correct} ACERTOS DE ${data.total}</div>
            </div>
        `;
    });

    const tableBody = document.getElementById('subject-stats-body');
    tableBody.innerHTML = '';
    Object.entries(stats.bySubject).sort((a, b) => b[1].total - a[1].total).forEach(([name, data]) => {
        const perc = (data.correct / data.total) * 100;
        tableBody.innerHTML += `
            <tr class="border-b border-slate-100">
                <td class="p-4 text-slate-600 font-medium">${name}</td>
                <td class="p-4 text-center text-slate-500">${data.correct} / ${data.total}</td>
                <td class="p-4 text-right font-black ${perc >= 70 ? 'text-emerald-500' : 'text-amber-500'}">${perc.toFixed(0)}%</td>
            </tr>
        `;
    });
}

function closeResults() {
    document.getElementById('results-overlay').classList.add('hidden');
}

function exportPDF() {
    window.print();
}
