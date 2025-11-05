// SELECTOR DE PLANTILLAS - CÓDIGO
function initTemplateSelector() {
    const templateToggle = document.getElementById('templateToggle');
    const templateModal = document.getElementById('templateModal');
    const templateList = document.getElementById('templateList');
    const templateItems = document.querySelectorAll('.template-item');

    if (!templateToggle || !templateModal) return;

    // Alternar visibilidad del modal
    templateToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        templateModal.classList.toggle('active');
    });

    // Cerrar modal al hacer clic fuera de él
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.template-selector')) {
            templateModal.classList.remove('active');
        }
    });

    // Cambiar plantilla
    templateItems.forEach(item => {
        item.addEventListener('click', function() {
            const template = this.getAttribute('data-template');
            
            // Remover clase active de todos los items
            templateItems.forEach(i => i.classList.remove('active'));
            
            // Agregar clase active al item seleccionado
            this.classList.add('active');
            
            // Redirigir a la plantilla seleccionada
            if (template !== getCurrentPage()) {
                window.location.href = template;
            }
            
            // Cerrar el modal después de seleccionar
            templateModal.classList.remove('active');
        });
    });

    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            templateModal.classList.remove('active');
        }
    });

    // Marcar la plantilla actual como activa
    function markCurrentTemplate() {
        const currentPage = getCurrentPage();
        templateItems.forEach(item => {
            if (item.getAttribute('data-template') === currentPage) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Obtener la página actual
    function getCurrentPage() {
        return window.location.pathname.split('/').pop() || 'index.html';
    }

    // Ejecutar cuando se carga la página
    markCurrentTemplate();
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTemplateSelector);
} else {
    initTemplateSelector();
}