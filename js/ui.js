function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const isHidden = sidebar.classList.contains('-translate-x-full');

    if (isHidden) {
        sidebar.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }
}

function renderNavGrid() {
    const container = document.getElementById('question-nav-buttons');
    container.innerHTML = '';
    allData.questoes.forEach((q, idx) => {
        const btn = document.createElement('button');
        btn.id = `nav-btn-${idx}`;
        btn.className = getNavBtnClass(idx);
        btn.innerText = q.number || (idx + 1);
        btn.onclick = () => { 
            jumpToQuestion(idx); 
            if (window.innerWidth < 1024) toggleSidebar(); 
        };
        container.appendChild(btn);
    });
}

function getNavBtnClass(idx) {
    const qNumber = allData.questoes[idx].number;
    const answered = !!userAnswers[qNumber];
    const active = idx === currentIndex;

    let base = "h-10 w-10 text-xs font-bold rounded-md flex items-center justify-center transition-all border ";
    if (active) return base + "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-600/20 z-10 scale-105";
    if (answered) return base + "bg-blue-600 border-blue-600 text-white";
    return base + "border-slate-200 text-slate-400 hover:border-slate-400";
}

function renderQuestion() {
    if (!allData || !allData.questoes.length) return;
    const q = allData.questoes[currentIndex];
    const container = document.getElementById('question-content');

    const area = q.area || "Caderno de Prova";
    const disciplina = q.disciplina || "Geral";
    const assunto = q.assunto || "Questão de Exame";

    document.getElementById('current-category').innerText = `${disciplina} -> ${assunto}`;
    document.getElementById('current-question-title').innerText = `Questão ${q.number}`;
    document.getElementById('current-index-display').innerText = currentIndex + 1;
    document.getElementById('btn-prev').disabled = currentIndex === 0;
    document.getElementById('btn-next').disabled = currentIndex === allData.questoes.length - 1;

    container.innerHTML = '';

    const badge = document.createElement('div');
    badge.className = "inline-flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider mb-4 border border-blue-100";
    badge.innerText = area; 
    container.appendChild(badge);

    const contentWrap = document.createElement('div');
    contentWrap.className = "text-slate-700 leading-relaxed text-lg space-y-6 mb-10";

    if (q.content && Array.isArray(q.content)) {
        let currentP = null;
        q.content.forEach(item => {
            if (item.type === 'image') {
                if (currentP) {
                    contentWrap.appendChild(currentP);
                    currentP = null;
                }
                const imgContainer = document.createElement('div');
                imgContainer.className = "bg-white p-2 rounded-xl border border-slate-200 my-6 shadow-sm";
                imgContainer.innerHTML = `<img src="${item.content}" alt="Imagem da Questão" class="w-full h-auto rounded-lg mx-auto" onerror="this.src='https://placehold.co/600x400?text=Imagem+Nao+Encontrada'">`;
                contentWrap.appendChild(imgContainer);
            } else if (item.type === 'text') {
                if (!currentP) {
                    currentP = document.createElement('p');
                    currentP.className = "whitespace-pre-wrap";
                }
                const span = document.createElement('span');
                span.textContent = item.content;
                if (item.font_style === 'bold' || (item.font_name && item.font_name.includes('Bold'))) {
                    span.classList.add('font-bold');
                } else if (item.font_style === 'italic' || (item.font_name && item.font_name.includes('Italic'))) {
                    span.classList.add('italic');
                }
                currentP.appendChild(span);
                currentP.appendChild(document.createTextNode(' '));
            }
        });
        if (currentP) {
            contentWrap.appendChild(currentP);
        }
    } else if (q.texto) {
        const p = document.createElement('p');
        p.className = "whitespace-pre-wrap";
        p.innerText = q.texto;
        contentWrap.appendChild(p);
    }
    container.appendChild(contentWrap);

    const altGrid = document.createElement('div');
    altGrid.className = "space-y-3 pb-10";

    if (q.alternatives) {
        const alts = Object.values(q.alternatives).sort((a, b) => a.alternative.localeCompare(b.alternative));
        
        alts.forEach(alt => {
            const letter = alt.alternative;
            const isChecked = userAnswers[q.number] === letter;
            const label = document.createElement('label');
            label.className = `flex items-start gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer group 
                ${isChecked ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-300'}`;
            
            let altHtml = '';
            if (alt.content && Array.isArray(alt.content)) {
                alt.content.forEach(c => {
                    if (c.type === 'image') {
                        altHtml += `<img src="${c.content}" class="max-w-xs block mt-2 mx-auto rounded"> `;
                    } else {
                        let styleCls = '';
                        if (c.font_style === 'bold' || c.font_name.includes('Bold')) styleCls = 'font-bold';
                        else if (c.font_style === 'italic' || c.font_name.includes('Italic')) styleCls = 'italic';
                        altHtml += `<span class="${styleCls}">${c.content}</span> `;
                    }
                });
            }

            label.innerHTML = `
                <input type="radio" name="question-${q.number}" value="${letter}" class="mt-1.5 w-4 h-4 text-blue-600" ${isChecked ? 'checked' : ''}>
                <div class="flex-1">
                    <span class="font-bold ${isChecked ? 'text-blue-700' : 'text-slate-400'}">${letter})</span>
                    <span class="text-slate-700 ml-1">${altHtml}</span>
                </div>
            `;

            label.querySelector('input').onchange = () => {
                userAnswers[q.number] = letter;
                saveProgress();
                updateProgress();
                renderQuestion(); 
                document.getElementById(`nav-btn-${currentIndex}`).className = getNavBtnClass(currentIndex);
            };
            altGrid.appendChild(label);
        });
    }
    container.appendChild(altGrid);

    allData.questoes.forEach((_, i) => {
        const btn = document.getElementById(`nav-btn-${i}`);
        if (btn) btn.className = getNavBtnClass(i);
    });

    document.getElementById('question-view').scrollTop = 0;
}
