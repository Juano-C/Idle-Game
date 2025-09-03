// Definición de edificios
const BUILDINGS = {
    collectors: {
        name: 'Recolector Automático',
        description: 'Genera esencia cósmica automáticamente',
        baseCost: 15,
        costMultiplier: 1.15,
        baseProduction: 0.5,
        unlockCondition: () => true
    },
    temple: {
        name: 'Templo Cósmico',
        description: 'Aumenta la efectividad de todos los recolectores',
        baseCost: 1000,
        costMultiplier: 1.25,
        baseProduction: 0,
        effect: (level) => ({ collectorMultiplier: 1 + level * 0.1 }),
        unlockCondition: () => gameState.resources.totalEssence >= 5000
    },
    forge: {
        name: 'Forja Estelar',
        description: 'Genera Metal Astral automáticamente',
        baseCost: 5000,
        costMultiplier: 1.3,
        baseProduction: 0.1,
        unlockCondition: () => gameState.resources.totalEssence >= 25000
    }
};

// Comprar un edificio
function buyBuilding(buildingType) {
    const building = BUILDINGS[buildingType];
    if (!building) return false;
    
    const currentLevel = gameState.buildings[buildingType] || 0;
    const cost = calculateBuildingCost(buildingType, currentLevel);
    
    if (gameState.resources.cosmicEssence >= cost && building.unlockCondition()) {
        gameState.resources.cosmicEssence -= cost;
        gameState.buildings[buildingType] = (gameState.buildings[buildingType] || 0) + 1;
        
        showNotification(`¡${building.name} mejorado al nivel ${gameState.buildings[buildingType]}!`);
        return true;
    }
    
    return false;
}

// Calcular costo de edificio
function calculateBuildingCost(buildingType, level) {
    const building = BUILDINGS[buildingType];
    if (!building) return Infinity;
    
    return Math.floor(building.baseCost * Math.pow(building.costMultiplier, level));
}

// Calcular producción total de edificios
function calculateTotalProduction() {
    let total = 0;
    
    // Producción de recolectores
    if (gameState.buildings.collectors) {
        let collectorMultiplier = 1;
        
        // Bonus del templo
        if (gameState.buildings.temple) {
            const templeEffect = BUILDINGS.temple.effect(gameState.buildings.temple);
            collectorMultiplier *= templeEffect.collectorMultiplier;
        }
        
        total += gameState.buildings.collectors * BUILDINGS.collectors.baseProduction * collectorMultiplier;
    }
    
    return total;
}

// Verificar edificios desbloqueados
function getUnlockedBuildings() {
    return Object.keys(BUILDINGS).filter(buildingType => 
        BUILDINGS[buildingType].unlockCondition()
    );
}
