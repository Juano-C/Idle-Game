// Mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.className = 'notification';
    if (type === 'error') notification.classList.add('error');
    if (type === 'warning') notification.classList.add('warning');
    if (type === 'success') notification.classList.add('success');
    
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}
