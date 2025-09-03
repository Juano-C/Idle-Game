// =============================================
// FUNCIONES GLOBALES PARA EL JUEGO
// =============================================

// Función global para prestigio
window.prestige = function() {
    try {
        const requiredEssence = gameState.resources.prestigeLevel * 100000;
        const nextRequiredEssence = (gameState.resources.prestigeLevel + 0.5) * 100000;
        if (gameState.resources.totalEssence < requiredEssence) {
            showNotification(`Necesitas ${formatNumber(requiredEssence)} esencia total para el Big Bang`, 'warning');
            return false;
        }

        if (confirm(`¿Realizar Big Bang y ganar +1 Estrellas de Dios? (Para el próximo big bang necesitarás ${formatNumber(nextRequiredEssence)})`)) {
            gameState.resources.godStars += 1;
            gameState.resources.cosmicEssence = 0;
            gameState.resources.totalEssence = 0;
            gameState.buildings.collectors = 0;
            gameState.buildings.collectorCost = 15;
            gameState.resources.prestigeLevel += 0.5;

            showNotification(`¡Big Bang! Tenes ${gameState.resources.godStars} Estrellas de Dios`, 'success');
            
            // Actualizar UI
            if (typeof renderGame === 'function') renderGame();
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error en prestige:', error);
        return false;
    }
}

// Función global para reiniciar completamente el juego
window.resetGameComplete = function() {
    if (confirm('¿Estás seguro de que quieres reiniciar TODO el juego? Se perderán todos los progresos.')) {
        gameState.resources.cosmicEssence = 0;
        gameState.resources.totalEssence = 0;
        gameState.resources.godStars = 0;
        
        gameState.buildings.collectors = 0;
        gameState.buildings.collectorCost = 15;
        gameState.buildings.collectorPower = 0.5;
        
        gameState.stats.clicks = 0;
        gameState.stats.playTime = 0;
        gameState.stats.startTime = Date.now();
        
        gameState.upgrades = {};
        gameState.achievements = {};
        
        localStorage.removeItem('idleForgeUniverse_save');
        
        // Actualizar UI
        if (typeof renderGame === 'function') {
            renderGame();
        } else {
            // Actualización de emergencia
            if (elements.cosmicEssence) elements.cosmicEssence.textContent = '0';
            if (elements.collectorsCount) elements.collectorsCount.textContent = '0';
            if (elements.essencePerSecond) elements.essencePerSecond.textContent = '0';
            if (elements.totalEssence) elements.totalEssence.textContent = '0';
            if (elements.totalClicks) elements.totalClicks.textContent = '0';
            if (elements.playTime) elements.playTime.textContent = '00:00:00';
            if (elements.godStars) elements.godStars.textContent = '0';
        }
        
        showNotification('¡Juego reiniciado completamente!', 'success');
    }
}

// Añadir botón de reinicio al UI
function addResetButton() {
    // Verificar si ya existe el botón
    if (document.getElementById('reset-button')) return;
    
    const resetBtn = document.createElement('button');
    resetBtn.id = 'reset-button';
    resetBtn.className = 'button warning';
    resetBtn.style.position = 'fixed';
    resetBtn.style.bottom = '20px';
    resetBtn.style.right = '20px';
    resetBtn.style.zIndex = '1000';
    resetBtn.textContent = '🔄 Reiniciar Todo';
    resetBtn.onclick = resetGameComplete;

    document.body.appendChild(resetBtn);
}

// Debug: Exponer variables globales para testing
window.debugGame = {
    gameState: gameState,
    buyCollector: window.buyCollector,
    prestige: window.prestige,
    resetGameComplete: window.resetGameComplete
};

// Inicializar cuando el juego esté listo
setTimeout(() => {
    addResetButton();
}, 1000);