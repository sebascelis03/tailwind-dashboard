// main.js - Funcionalidades básicas del dashboard

document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard cargado correctamente');
    
    // Efecto de carga inicial
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.classList.add('fade-in');
    }
    
    // Contador animado para las stats cards
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        // Evitar división por cero si la duración es muy corta
        const increment = target / (duration / 16); 
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = formatNumber(target);
                clearInterval(timer);
            } else {
                element.textContent = formatNumber(Math.floor(current));
            }
        }, 16); // 16ms ~ 60fps
    }
    
    // Formatear números
    function formatNumber(num) {
        // El ejercicio original usa 'k' para miles
        if (num >= 1000) {
            // Usa 1 decimal para 'k' (ej. 1.2k, 45.7k)
            return (num / 1000).toFixed(1) + 'k';
        }
        // Para números menores a 1000, solo los convierte a string
        return num.toString();
    }
    
    // Inicializar contadores cuando son visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber) {
                    // El data-target fue añadido en el HTML
                    const target = parseInt(statNumber.getAttribute('data-target'));
                    // Asegurarse de que target sea un número válido
                    if (!isNaN(target) && !statNumber.classList.contains('animated')) {
                        animateCounter(statNumber, target);
                        statNumber.classList.add('animated');
                    }
                }
            }
        });
    });
    
    // Observar todas las stats cards
    document.querySelectorAll('.stat-card').forEach(card => {
        observer.observe(card);
    });
    
    // Manejar clicks en tarjetas (efecto de "levantar")
    document.querySelectorAll('.stat-card, .user-card').forEach(card => {
        card.addEventListener('click', function() {
            // 'hover-lift' es una clase de custom.css
            // Este código es solo un ejemplo, la clase CSS ya lo hace con :hover
            // Lo dejaremos como lo puso el profe
            this.classList.toggle('hover-lift');
        });
    });
    
    // Actualizar hora actual
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });
        const dateString = now.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // El id 'current-time' fue añadido en el HTML
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            timeElement.textContent = `${dateString} - ${timeString}`;
        }
    }
    
    // Actualizar cada minuto
    setInterval(updateTime, 60000);
    // Llamar una vez al cargar
    updateTime();
    
    // Manejar formularios (ejemplo)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Aquí iría la lógica de envío del formulario
            console.log('Formulario enviado:', this);
        });
    });
});

// Funciones utilitarias
const DashboardUtils = {
    // Formatear moneda
    formatCurrency: function(amount, currency = 'USD') {
        return new Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: currency
        }).format(amount);
    },
    
    // Formatear fecha
    formatDate: function(date) {
        return new Intl.DateTimeFormat('es-ES').format(new Date(date));
    },
    
    // Generar color aleatorio
    getRandomColor: function() {
        const colors = ['blue', 'green', 'purple', 'red', 'yellow', 'indigo'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
};