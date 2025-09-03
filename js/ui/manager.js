// Renderizar el juego completo
function renderGame() {
    try {
        renderResources();
        renderAutomation();
        renderStats();
        renderPrestige();
    } catch (error) {
        console.error('Error en renderGame:', error);
    }
}

// Renderizar recursos
function renderResources() {
    if (!elements || !elements.cosmicEssence) return;

    elements.cosmicEssence.textContent = formatNumber(gameState.resources.cosmicEssence);
    elements.collectorsCount.textContent = gameState.buildings.collectors;
    elements.essencePerSecond.textContent = formatNumber(calculateResourcesPerSecond());
    elements.totalEssence.textContent = formatNumber(gameState.resources.totalEssence);
    elements.godStars.textContent = gameState.resources.godStars;
}

function renderAutomation() {
    if (!elements.automationContainer) return;

    // Si el botón aún no existe, crearlo
    if (!elements.buyCollectorBtn) {
        elements.automationContainer.innerHTML = `
            <div class="upgrade-item">
                <div class="upgrade-info">
                    <div class="upgrade-name">Recolector Automático</div>
                    <div class="upgrade-description">Genera ${gameState.buildings.collectorPower} esencia/segundo</div>
                </div>
                <button class="button" id="buy-collector-btn">Comprar</button>
            </div>
        `;

        elements.buyCollectorBtn = document.getElementById('buy-collector-btn');
        elements.buyCollectorBtn.onclick = function (event) {
            event.stopPropagation();
            if (gameState.resources.cosmicEssence >= gameState.buildings.collectorCost) {
                gameState.resources.cosmicEssence -= gameState.buildings.collectorCost;
                gameState.buildings.collectors++;
                gameState.buildings.collectorCost = Math.ceil(gameState.buildings.collectorCost * 1.15);
                showNotification('¡Recolector comprado!');
                renderResources();
                renderStats();
                renderAutomation();
                checkAchievements();
                renderAchievementsList();
            }
        };
    }

    // Solo actualizar el texto y estado del botón
    elements.buyCollectorBtn.textContent = `Comprar (${gameState.buildings.collectorCost})`;
    elements.buyCollectorBtn.disabled = !(gameState.resources.cosmicEssence >= gameState.buildings.collectorCost);
}

// Renderizar sistema de prestigio
function renderPrestige() {
    if (!elements.prestigeContainer || !elements.prestigeButton || !elements.godStars) return;

    const requiredEssence = 100000;
    const canPrestige = gameState.resources.totalEssence >= requiredEssence;

    // ACTUALIZAR BOTÓN
    elements.prestigeButton.disabled = !canPrestige;

    // ACTUALIZAR CONTADOR DE ESTRELLAS
    elements.godStars.textContent = gameState.resources.godStars;

    // Crear o actualizar elemento de info
    let prestigeInfo = document.getElementById('prestige-info');
    if (!prestigeInfo) {
        prestigeInfo = document.createElement('div');
        prestigeInfo.id = 'prestige-info';
        prestigeInfo.style.marginTop = '10px';
        prestigeInfo.style.fontSize = '0.9em';
        prestigeInfo.style.opacity = '0.8';
        elements.prestigeContainer.appendChild(prestigeInfo);
    }
}

// Renderizar estadísticas
function renderStats() {
    if (!elements.totalClicks || !elements.playTime) return;

    elements.totalClicks.textContent = gameState.stats.clicks;
    elements.playTime.textContent = formatTime(gameState.stats.playTime);
}

// Renderizar lista de logros
function renderAchievementsList() {
    achievementsListContainer.innerHTML = '';

    achievementsList.forEach(ach => {
        const unlocked = gameState.achievements[ach.id] || false;
        const status = unlocked ? '✅ Desbloqueado' : '🔒 Bloqueado';

        const achElement = document.createElement('div');
        achElement.className = 'achievement-item';
        achElement.style.marginBottom = '10px';
        achElement.innerHTML = `
            <strong>${ach.name}</strong><br>
            <small>${ach.description}</small><br>
            Estado: ${status}<br>
            Recompensa: ${ach.reward} esencia
        `;

        achievementsListContainer.appendChild(achElement);
    });
}

const achievementsList = [
    { id: 'firstClick', name: 'Primer Click', description: 'Haz tu primer clic', reward: 10 },
    { id: 'firstCollector', name: 'Primer Recolector', description: 'Compra un recolector', reward: 25 },
    { id: 'clickMaster', name: 'Maestro del Clic', description: 'Haz 100 clics', reward: 100 },
    { id: 'essenceHoarder', name: 'Acumulador Cósmico', description: 'Alcanza 10,000 de esencia', reward: 500 }
];

// Referencias al modal
const achievementsModal = document.getElementById('achievements-modal');
const achievementsBtn = document.getElementById('view-achievements-btn');
const closeAchievementsBtn = document.getElementById('close-achievements-btn');
const achievementsListContainer = document.getElementById('achievements-list');

// Abrir modal
achievementsBtn.addEventListener('click', () => {
    renderAchievementsList();
    achievementsModal.classList.remove('hidden');
});

// Cerrar modal
closeAchievementsBtn.addEventListener('click', () => {
    achievementsModal.classList.add('hidden');
});
