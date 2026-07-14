window["__codeletBootstrap__"]=JSON.parse('{"A":"A","B":"20260706-01-aaa7700"}');


        let allGuests = [];
        let selectedGuest = null;
        let confirmed = false;
        let companions = 0;

        const searchInput = document.getElementById('search-input');
        const resultsList = document.getElementById('results-list');
        const noResults = document.getElementById('no-results');
        const confirmSection = document.getElementById('confirm-section');
        const selectedNameEl = document.getElementById('selected-name');
        const toggleBtn = document.getElementById('toggle-btn');
        const companionsVal = document.getElementById('companions-val');
        const saveBtn = document.getElementById('save-btn');
        const saveMsg = document.getElementById('save-msg');
        const errorMsg = document.getElementById('error-msg');

        // Toggle
        toggleBtn.addEventListener('click', () => {
            confirmed = !confirmed;
            toggleBtn.setAttribute('aria-pressed', confirmed);
            toggleBtn.style.backgroundColor = confirmed ? '#10b981' : '#d1d5db';
            toggleBtn.querySelector('span').style.transform = confirmed ? 'translateX(28px)' : 'translateX(0)';
        });

        // Companions
        document.getElementById('dec-btn').addEventListener('click', () => {
            if (companions > 0) { companions--; companionsVal.textContent = companions; }
        });
        document.getElementById('inc-btn').addEventListener('click', () => {
            companions++; companionsVal.textContent = companions;
        });

        // Search
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim().toLowerCase();
            resultsList.innerHTML = '';
            if (!q) { noResults.classList.add('hidden'); return; }
            const matches = allGuests.filter(g => g.nome.toLowerCase().includes(q));
            noResults.classList.toggle('hidden', matches.length > 0);
            matches.forEach(g => {
                const li = document.createElement('li');
                li.className = 'guest-item px-4 py-2 rounded-lg cursor-pointer flex justify-between items-center';
                li.innerHTML = `<span class="font-medium">${g.nome}</span><span class="text-xs px-2 py-0.5 rounded-full ${g.confirmado ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}">${g.confirmado ? 'Confirmado' : 'Pendente'}</span>`;
                li.addEventListener('click', () => selectGuest(g));
                resultsList.appendChild(li);
            });
        });

        function selectGuest(g) {
            selectedGuest = g;
            confirmed = g.confirmado;
            companions = g.acompanhantes;
            selectedNameEl.textContent = g.nome;
            companionsVal.textContent = companions;
            toggleBtn.setAttribute('aria-pressed', confirmed);
            toggleBtn.style.backgroundColor = confirmed ? '#10b981' : '#d1d5db';
            toggleBtn.querySelector('span').style.transform = confirmed ? 'translateX(28px)' : 'translateX(0)';
            confirmSection.classList.remove('hidden');
            saveMsg.classList.add('hidden');
            errorMsg.classList.add('hidden');
        }

        // Save
        saveBtn.addEventListener('click', async () => {
            if (!selectedGuest) return;
            saveBtn.disabled = true;
            saveBtn.textContent = 'Salvando...';
            saveMsg.classList.add('hidden');
            errorMsg.classList.add('hidden');

            const updated = { ...selectedGuest, confirmado: confirmed, acompanhantes: companions };
            const result = await window.dataSdk.update(updated);

            if (result.isOk) {
                saveMsg.classList.remove('hidden');
            } else {
                errorMsg.textContent = 'Erro ao salvar. Tente novamente.';
                errorMsg.classList.remove('hidden');
            }
            saveBtn.disabled = false;
            saveBtn.textContent = 'Salvar Confirmação';
        });

        // Status
        function updateStats(data) {
            document.getElementById('val-total').textContent = data.length;
            const conf = data.filter(g => g.confirmado);
            document.getElementById('val-confirmed').textContent = conf.length;
            document.getElementById('val-pending').textContent = data.length - conf.length;
            document.getElementById('val-companions').textContent = data.reduce((s, g) => s + (g.acompanhantes || 0), 0);
        }

        // Data SDK
        const handler = {
            onDataChanged(data) {
                allGuests = data;
                updateStats(data);
                if (selectedGuest) {
                    const fresh = data.find(g => g.__backendId === selectedGuest.__backendId);
                    if (fresh) selectedGuest = fresh;
                }
            }
        };

        (async () => {
            await window.dataSdk.init(handler);
            lucide.createIcons();
        })();
    

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'a16b2176e36bdcd8',t:'MTc4MzMwNDQzMS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();