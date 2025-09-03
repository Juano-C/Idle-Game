// Configuración del juego
const GAME_CONFIG = {
    version: '1.0.0',
    saveKey: 'idleForgeUniverse_save',
    autoSaveInterval: 30000,
    notificationDuration: 3000
};

// Estado global del juego
const gameState = {
    resources: {
        cosmicEssence: 0,
        totalEssence: 0,
        godStars: 0,
        prestigeLevel: 0
    },
    buildings: {
        collectors: 0,
        collectorCost: 15,
        collectorPower: 0.5
    },
    upgrades: {},
    achievements: {},
    stats: {
        clicks: 0,
        playTime: 0,
        startTime: Date.now()
    }
};

// Elementos del DOM
const elements = {};

// Inicializar el juego
function initializeGame() {
    console.log('Inicializando Idle Forge Universe v' + GAME_CONFIG.version);

    loadElements();

    if (!loadGame()) {
        showNotification('Nueva partida iniciada', 'info');
    }

    setupEventListeners();
    startGameLoop();
    startRenderLoop();

    console.log('Juego inicializado correctamente');
}

// Cargar elementos del DOM
function loadElements() {
    elements.cosmicEssence = document.getElementById('cosmic-essence');
    elements.collectorsCount = document.getElementById('collectors-count');
    elements.essencePerSecond = document.getElementById('essence-per-second');
    elements.clickArea = document.getElementById('click-area');
    elements.automationContainer = document.getElementById('automation-container');
    elements.upgradesContainer = document.getElementById('upgrades-container');
    elements.prestigeContainer = document.getElementById('prestige-container');
    elements.prestigeButton = document.getElementById('prestige-button');
    elements.notification = document.getElementById('notification');
    elements.totalEssence = document.getElementById('total-essence');
    elements.totalClicks = document.getElementById('total-clicks');
    elements.playTime = document.getElementById('play-time');
    elements.godStars = document.getElementById('god-stars');
    elements.achievementsContainer = document.getElementById('achievements-container');
}

// Bucle principal del juego
function startGameLoop() {
    setInterval(() => {
        const productionPerSecond = calculateResourcesPerSecond();

        if (productionPerSecond > 0) {
            const gain = productionPerSecond * 0.1;

            gameState.resources.cosmicEssence += gain;
            gameState.resources.totalEssence += gain;
            gameState.stats.playTime += 0.1;

            checkAchievements();
        }
    }, 100);
}

// Bucle de renderizado
function startRenderLoop() {
    let lastRender = 0;
    let renderCount = 0;

    function render(timestamp) {
        // Renderizar solo 10 veces por segundo (100ms por frame)
        if (timestamp - lastRender > 1000) {
            if (renderCount % 5 === 0) { // Renderizar completo cada 500ms
                renderGame();
            } else { // Renderizar solo recursos cada 100ms
                renderResources();
            }

            lastRender = timestamp;
            renderCount++;
        }
        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
}

// Configurar event listeners
function setupEventListeners() {

    if (elements.clickArea) {
        elements.clickArea.addEventListener('click', handleClick);
    }

    // EVENT LISTENER PARA BIG BANG
    if (elements.prestigeButton) {
        elements.prestigeButton.replaceWith(elements.prestigeButton.cloneNode(true));
        const newPrestigeBtn = document.getElementById('prestige-button');

        elements.prestigeButton = newPrestigeBtn; // ✅ Actualiza la referencia usada en renderPrestige()

        newPrestigeBtn.onclick = function () {
            console.log('🎯 BOTÓN BIG BANG CLICKEADO');
            prestige(); // Llamar a la función de prestigio
        };
    }

    window.addEventListener('beforeunload', saveGame);
    setInterval(() => saveGame(), 30000);
}

// Manejar clic del jugador
function handleClick(event) {
    // Ganancia por clic
    let clickGain = 100000; // Modo debug

    // Bonus de estrellas de dios
    clickGain *= (1 + gameState.resources.godStars * 0.1);

    // Aplicar ganancia
    gameState.resources.cosmicEssence += clickGain;
    gameState.resources.totalEssence += clickGain;
    gameState.stats.clicks++;

    // Actualizar UI inmediatamente
    renderResources();
    renderAutomation();
    renderPrestige();
    checkAchievements();

    // Efecto visual
    createClickEffect(event);
}

// Calcular recursos por segundo
function calculateResourcesPerSecond() {
    try {
        return gameState.buildings.collectors * gameState.buildings.collectorPower * (1 + gameState.resources.godStars * 0.1);
    } catch (error) {
        console.error('Error en calculateResourcesPerSecond:', error);
        return 0;
    }
}

function checkAchievements() {
    if (gameState.stats.clicks === 1) {
        unlockAchievement('firstClick');
    }
    if (gameState.buildings.collectors >= 1) {
        unlockAchievement('firstCollector');
    }
    if (gameState.stats.clicks >= 100) {
        unlockAchievement('clickMaster');
    }
    if (gameState.resources.totalEssence >= 10000) {
        unlockAchievement('essenceHoarder');
    }
}

function unlockAchievement(id) {
    if (!gameState.achievements[id]) {
        gameState.achievements[id] = true;

        const achievement = achievementsList.find(a => a.id === id);
        if (achievement) {
            gameState.resources.cosmicEssence += achievement.reward;
            showNotification(`¡Logro desbloqueado: ${achievement.name}! +${achievement.reward} esencia`, 'success');
        }

        // Contador de logros desbloqueados
        gameState.achievements.unlockedCount = (gameState.achievements.unlockedCount || 0) + 1;

        if (typeof saveGame === 'function') saveGame();
        if (typeof renderAchievementsList === 'function') renderAchievementsList();
        renderResources();
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
    initializeGame();
});