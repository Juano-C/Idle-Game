// Realizar prestigio
function prestige() {
    // Calcular estrellas de dios ganadas
    const starsGained = calculateGodStars();

    // Aplicar prestigio
    gameState.resources.godStars += starsGained;
    
    // Guardar logro
    gameState.achievements.prestigeCount = (gameState.achievements.prestigeCount || 0) + 1;
    
    // Reiniciar recursos y edificios
    resetAfterPrestige();
    
    showNotification(`¡Big Bang completado! Ganaste ${starsGained} Estrellas de Dios`, 'success');
    return true;
}

// Calcular estrellas de dios ganadas
function calculateGodStars() {
    const essence = gameState.resources.totalEssence;
    return Math.floor(Math.sqrt(essence / 100000));
}

// Reiniciar después de prestigio
function resetAfterPrestige() {
    // Guardar estadísticas importantes
    const oldStats = {
        totalClicks: gameState.stats.clicks,
        totalPlayTime: gameState.stats.playTime,
        prestigeCount: gameState.achievements.prestigeCount || 0
    };
    
    // Reiniciar estado del juego
    gameState.resources.cosmicEssence = 0;
    gameState.resources.totalEssence = 0;
    
    // Reiniciar edificios
    gameState.buildings = {
        collectors: 0,
        collectorCost: 15,
        collectorPower: 0.5
    };
    
    // Reiniciar upgrades
    gameState.upgrades = {};
    
    // Mantener algunas estadísticas
    gameState.stats.clicks = oldStats.totalClicks;
    gameState.stats.playTime = oldStats.totalPlayTime;
}

// Calcular multiplicador de prestigio
function getPrestigeMultiplier() {
    return 1 + (gameState.resources.godStars * 0.1);
}

// Renderizar panel de prestigio
function renderPrestige() {
    const canPrestige = gameState.resources.totalEssence >= 100000;
    const starsGained = calculateGodStars();

    elements.prestigeButton.disabled = !canPrestige;

    elements.prestigeContainer.innerHTML = `
        <div class="upgrade-item">
            <div class="upgrade-info">
                <div class="upgrade-name">Estrellas de Dios: ${gameState.resources.godStars}</div>
                <div class="upgrade-description">
                    Multiplicador actual: +${(gameState.resources.godStars * 10).toFixed(1)}%<br>
                    ${canPrestige ? `Ganarás: ${starsGained} estrellas` : ''}
                </div>
            </div>
            <button class="button" onclick="prestige()" ${!canPrestige ? 'disabled' : ''}>
                Big Bang
            </button>
        </div>
    `;
}
