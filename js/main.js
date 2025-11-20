/**
 * ============================================
 * LABORATORIO 2 - CSS AVANZADO
 * JavaScript Interactivo
 * Autor: [Tu Nombre]
 * Fecha: Noviembre 2024
 * ============================================
 */

// ===== ESPERAR A QUE EL DOM ESTÉ CARGADO =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Laboratorio de CSS Avanzado con Bootstrap 5 - Cargado exitosamente');
    
    // Inicializar funcionalidades
    initFormValidation();
    initAnimations();
    initTooltips();
    initFormCounters();
    initSmoothScroll();
    
    console.log('✅ Todas las funcionalidades inicializadas');
});

// ===== VALIDACIÓN DE FORMULARIOS =====
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach((form, index) => {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevenir envío real
            
            // Verificar validez del formulario
            if (!form.checkValidity()) {
                event.stopPropagation();
                form.classList.add('was-validated');
                
                showNotification('Por favor, complete todos los campos requeridos', 'warning');
            } else {
                // Formulario válido - simulación de envío
                showNotification('Formulario enviado exitosamente (simulación)', 'success');
                
                // Opcional: Resetear formulario después de 2 segundos
                setTimeout(() => {
                    form.reset();
                    form.classList.remove('was-validated');
                }, 2000);
            }
        });
    });
    
    console.log(`📋 Validación configurada para ${forms.length} formularios`);
}

// ===== SISTEMA DE NOTIFICACIONES =====
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.setAttribute('role', 'alert');
    
    notification.innerHTML = `
        <strong>${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : 'ℹ️'}</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remover después de 4 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== ANIMACIONES AL HACER SCROLL =====
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-out';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar todos los contenedores de partes
    const containers = document.querySelectorAll('.parte-container');
    containers.forEach(container => observer.observe(container));
    
    console.log(`✨ Animaciones configuradas para ${containers.length} elementos`);
}

// ===== TOOLTIPS DE BOOTSTRAP =====
function initTooltips() {
    // Habilitar todos los tooltips si Bootstrap JS está cargado
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(
            document.querySelectorAll('[data-bs-toggle="tooltip"]')
        );
        
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
        
        console.log(`💡 ${tooltipTriggerList.length} tooltips inicializados`);
    }
}

// ===== CONTADORES DE CARACTERES PARA INPUTS =====
function initFormCounters() {
    // Añadir contadores a textareas
    const textareas = document.querySelectorAll('textarea.form-control');
    
    textareas.forEach(textarea => {
        // Crear elemento contador
        const counter = document.createElement('div');
        counter.className = 'form-text text-end';
        counter.style.fontSize = '0.875rem';
        
        // Función para actualizar contador
        const updateCounter = () => {
            const length = textarea.value.length;
            const maxLength = textarea.getAttribute('maxlength') || '∞';
            counter.textContent = `Caracteres: ${length}${maxLength !== '∞' ? '/' + maxLength : ''}`;
            
            // Cambiar color si se acerca al límite
            if (maxLength !== '∞' && length > maxLength * 0.9) {
                counter.classList.add('text-warning');
            } else {
                counter.classList.remove('text-warning');
            }
        };
        
        // Insertar contador después del textarea
        textarea.parentNode.appendChild(counter);
        
        // Actualizar al escribir
        textarea.addEventListener('input', updateCounter);
        
        // Inicializar contador
        updateCounter();
    });
    
    console.log(`🔢 Contadores añadidos a ${textareas.length} textareas`);
}

// ===== SCROLL SUAVE A SECCIONES =====
function initSmoothScroll() {
    // Crear menú de navegación rápida si no existe
    createQuickNavMenu();
    
    // Agregar smooth scroll a todos los enlaces internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#' && targetId !== '') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    console.log('📜 Scroll suave configurado');
}

// ===== MENÚ DE NAVEGACIÓN RÁPIDA =====
function createQuickNavMenu() {
    const sectionHeaders = document.querySelectorAll('.section-header h2');
    
    if (sectionHeaders.length > 0) {
        const nav = document.createElement('nav');
        nav.className = 'quick-nav position-fixed top-50 end-0 translate-middle-y d-none d-lg-block';
        nav.style.zIndex = '1000';
        nav.style.marginRight = '10px';
        
        const navList = document.createElement('ul');
        navList.className = 'list-unstyled';
        navList.style.background = 'white';
        navList.style.padding = '10px';
        navList.style.borderRadius = '8px';
        navList.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        
        sectionHeaders.forEach((header, index) => {
            // Asignar ID si no tiene
            let headerId = header.parentElement.id || `section-${index}`;
            if (!header.parentElement.id) {
                header.parentElement.id = headerId;
            }
            
            const li = document.createElement('li');
            li.className = 'mb-2';
            
            const a = document.createElement('a');
            a.href = `#${headerId}`;
            a.textContent = `Parte ${index + 1}`;
            a.className = 'text-decoration-none d-block px-2 py-1 rounded';
            a.style.fontSize = '0.875rem';
            a.style.transition = 'all 0.3s';
            
            a.addEventListener('mouseenter', () => {
                a.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                a.style.color = 'white';
            });
            
            a.addEventListener('mouseleave', () => {
                a.style.background = 'transparent';
                a.style.color = '';
            });
            
            li.appendChild(a);
            navList.appendChild(li);
        });
        
        nav.appendChild(navList);
        document.body.appendChild(nav);
        
        console.log('🧭 Menú de navegación rápida creado');
    }
}

// ===== COPIAR CÓDIGO AL PORTAPAPELES =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Código copiado al portapapeles', 'success');
    }).catch(err => {
        console.error('Error al copiar:', err);
        showNotification('Error al copiar el código', 'danger');
    });
}

// ===== MODO OSCURO (OPCIONAL) =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    showNotification(
        isDark ? 'Modo oscuro activado' : 'Modo claro activado',
        'info'
    );
}

// ===== ESTADÍSTICAS DEL FORMULARIO =====
function getFormStats() {
    const forms = document.querySelectorAll('form');
    const inputs = document.querySelectorAll('input, textarea, select');
    const buttons = document.querySelectorAll('button');
    
    const stats = {
        totalForms: forms.length,
        totalInputs: inputs.length,
        totalButtons: buttons.length,
        inputTypes: {}
    };
    
    inputs.forEach(input => {
        const type = input.type || 'select';
        stats.inputTypes[type] = (stats.inputTypes[type] || 0) + 1;
    });
    
    console.table(stats);
    return stats;
}

// ===== VALIDACIÓN EN TIEMPO REAL =====
function addRealTimeValidation(inputElement) {
    inputElement.addEventListener('blur', function() {
        if (this.checkValidity()) {
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        } else {
            this.classList.remove('is-valid');
            this.classList.add('is-invalid');
        }
    });
}

// ===== RESET DE TODOS LOS FORMULARIOS =====
function resetAllForms() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.reset();
        form.classList.remove('was-validated');
    });
    showNotification('Todos los formularios han sido reseteados', 'info');
}

// ===== EXPORTAR FUNCIONES GLOBALES =====
window.labFunctions = {
    copyToClipboard,
    toggleDarkMode,
    getFormStats,
    resetAllForms,
    showNotification
};

// ===== LOG DE BIENVENIDA =====
console.log('%c🎓 Laboratorio 2: CSS Avanzado con Bootstrap 5', 
    'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%c✨ Funcionalidades cargadas exitosamente', 
    'color: #48bb78; font-size: 14px;');
console.log('%cℹ️ Usa labFunctions para acceder a las funciones disponibles', 
    'color: #4299e1; font-size: 12px;');
