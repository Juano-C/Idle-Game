// Generar recursos automáticamente
function generateResources() {
    const production = calculateTotalProduction();
    const timeFactor = 0.1; // Actualizamos 10 veces por segundo
    
    gameState.resources.cosmicEssence += production * timeFactor;
    gameState.resources.totalEssence += production * timeFactor;
    gameState.stats.playTime += timeFactor;
}

// Crear efecto visual de clic
function createClickEffect(event) {
    const effect = document.createElement('div');
    effect.className = 'float-text';
    effect.textContent = `+${formatNumber(1 * (1 + gameState.resources.godStars * 0.1))}`;
    effect.style.left = `${event.clientX}px`;
    effect.style.top = `${event.clientY}px`;
    
    document.body.appendChild(effect);
    
    // Remover después de la animación
    setTimeout(() => {
        effect.remove();
    }, 1000);
}

// Calcular recursos por segundo
function calculateResourcesPerSecond() {
    try {
        // Cálculo base: recolectores * poder por recolector
        let production = gameState.buildings.collectors * gameState.buildings.collectorPower;
        
        // Multiplicador de estrellas de dios
        production *= (1 + gameState.resources.godStars * 0.1);
        
        // console.log('Cálculo EPS:', gameState.buildings.collectors, 'recolectores *', gameState.buildings.collectorPower, '=', production);
        
        return production;
    } catch (error) {
        console.error('Error en calculateResourcesPerSecond:', error);
        return 0;
    }
}

// Verificar si se puede comprar algo
function canAfford(cost) {
    return gameState.resources.cosmicEssence >= cost;
}

// Hacer función global para que core.js pueda usarla
window.calculateResourcesPerSecond = calculateResourcesPerSecond;