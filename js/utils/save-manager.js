// Guardar la partida
function saveGame() {
    const saveData = {
        resources: gameState.resources,
        buildings: gameState.buildings,
        upgrades: gameState.upgrades,
        achievements: gameState.achievements,
        stats: gameState.stats,
        version: '1.0.0'
    };

    localStorage.setItem('idleForgeUniverse_save', JSON.stringify(saveData));
    return true;
}

// Cargar la partida
function loadGame() {
    try {
        const saveData = localStorage.getItem('idleForgeUniverse_save');
        if (!saveData) return false;

        const parsed = JSON.parse(saveData);

        if (parsed.resources) Object.assign(gameState.resources, parsed.resources);
        if (parsed.buildings) Object.assign(gameState.buildings, parsed.buildings);
        if (parsed.achievements) Object.assign(gameState.achievements, parsed.achievements);
        if (parsed.stats) Object.assign(gameState.stats, parsed.stats);

        checkAchievements();

        return true;
    } catch (error) {
        console.error('Error loading save:', error);
        return false;
    }
}
