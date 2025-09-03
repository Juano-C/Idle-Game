// Crear UI de gestión de guardados
function createSaveUI() {
    const saveUI = document.createElement('div');
    saveUI.className = 'save-ui';
    saveUI.innerHTML = `
        <div class="save-buttons">
            <button class="button small" onclick="exportSave()">Exportar</button>
            <button class="button small" onclick="showImportDialog()">Importar</button>
            <button class="button small warning" onclick="resetGame()">Reiniciar</button>
        </div>
        <input type="file" id="import-file" accept=".json" style="display: none;">
    `;
    
    document.body.appendChild(saveUI);
    return saveUI;
}

// Mostrar diálogo de importación
function showImportDialog() {
    const fileInput = document.getElementById('import-file');
    if (!fileInput) return;
    
    fileInput.click();
    fileInput.onchange = (e) => {
        if (e.target.files.length > 0) {
            importSave(e.target.files[0]);
        }
    };
}

// Mostrar información de guardado
function showSaveInfo() {
    const lastSave = localStorage.getItem('idleForgeUniverse_save');
    if (!lastSave) return 'No hay partida guardada';
    
    try {
        const saveData = JSON.parse(lastSave);
        return `Último guardado: ${new Date(saveData.timestamp).toLocaleString()}`;
    } catch (error) {
        return 'Información de guardado no disponible';
    }
}

// Actualizar UI de guardado
function updateSaveUI() {
    const saveUI = document.querySelector('.save-ui');
    if (saveUI) {
        saveUI.querySelector('.save-info').textContent = showSaveInfo();
    }
}
