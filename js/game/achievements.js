// Definición de logros
const ACHIEVEMENTS = {
    firstClick: {
        name: 'Primeros Pasos',
        description: 'Haz tu primer clic',
        reward: 10,
        condition: () => gameState.stats.clicks >= 1,
        unlocked: false
    },
    firstCollector: {
        name: 'Automatización Inicial',
        description: 'Compra tu primer recolector automático',
        reward: 25,
        condition: () => gameState.buildings.collectors >= 1,
        unlocked: false
    },
    essenceMillionaire: {
        name: 'Millonario Cósmico',
        description: 'Consigue 1,000,000 de esencia cósmica',
        reward: 100,
        condition: () => gameState.resources.totalEssence >= 1000000,
        unlocked: false
    },
    firstPrestige: {
        name: 'Renacimiento Cósmico',
        description: 'Realiza tu primer Big Bang',
        reward: 250,
        condition: () => (gameState.achievements.prestigeCount || 0) >= 1,
        unlocked: false
    },
    clickMaster: {
        name: 'Maestro del Clic',
        description: 'Haz 10,000 clics',
        reward: 150,
        condition: () => gameState.stats.clicks >= 10000,
        unlocked: false
    }
};

// Verificar logros
function checkAchievements() {
    let newAchievements = 0;
    
    Object.keys(ACHIEVEMENTS).forEach(achievementId => {
        const achievement = ACHIEVEMENTS[achievementId];
        
        if (!achievement.unlocked && achievement.condition()) {
            unlockAchievement(achievementId);
            newAchievements++;
        }
    });
    
    return newAchievements;
}

// Renderizar logros
function renderAchievements() {
    const unlockedCount = gameState.achievements.unlockedCount || 0;
    const totalCount = Object.keys(ACHIEVEMENTS).length;
    
    let achievementsHTML = `
        <div class="achievement-progress">
            Logros: ${unlockedCount}/${totalCount}
        </div>
    `;
    
    Object.keys(ACHIEVEMENTS).forEach(achievementId => {
        const achievement = ACHIEVEMENTS[achievementId];
        const isUnlocked = achievement.unlocked;
        
        achievementsHTML += `
            <div class="achievement-item ${isUnlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon">${isUnlocked ? '✓' : '?'}</div>
                <div class="achievement-info">
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-description">${achievement.description}</div>
                    <div class="achievement-reward">Recompensa: +${achievement.reward} esencia</div>
                </div>
                ${isUnlocked ? '<div class="achievement-status">¡Completado!</div>' : ''}
            </div>
        `;
    });
    
    elements.achievementsContainer.innerHTML = achievementsHTML;
}

// Obtener progreso de logros
function getAchievementProgress() {
    const unlocked = Object.values(ACHIEVEMENTS).filter(a => a.unlocked).length;
    const total = Object.keys(ACHIEVEMENTS).length;
    
    return {
        unlocked,
        total,
        percentage: (unlocked / total) * 100
    };
}
