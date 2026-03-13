// js/chart-logic.js

const MarketChart = {
    instance: null,

    init: function() {
        const ctx = document.getElementById('marketChart').getContext('2d');
        
        // Datos simulados de la última semana (Tendencia)
        const labels = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'];
        const dataPoints = [2310, 2340, 2325, 2360, 2350, 2380, 2350];

        this.instance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Precio Oro (USD/oz)',
                    data: dataPoints,
                    borderColor: '#fbbf24',
                    backgroundColor: 'rgba(251, 191, 36, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                }
            }
        });
    }
};