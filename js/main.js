// js/main.js

// 1. Estado de la aplicación (La fuente de la verdad)
const state = {
    inventory: MineralStore.getInventory(),
    market: null,
    currentCurrency: 'USD'
};

// 2. Función de Inicialización
async function initApp() {
    console.log("🚀 Iniciando Terminal de Trading...");
    
    // Obtener datos iniciales de la API
    state.market = await MineralAPI.fetchMarketData(state.currentCurrency);
    
    // Inicializar el Gráfico
    if (typeof MarketChart !== 'undefined') {
        MarketChart.init();
    }

    // Primera renderización
    updateUI();
    
    // Configurar eventos
    setupEventListeners();
}

// 3. Actualización Global de la Interfaz
function updateUI() {
    renderMinerals(state.inventory);
    updateTotals();
    document.getElementById('update-time').innerText = `Sync: ${state.market.lastUpdate}`;
}

// 4. Renderizado de Tarjetas (Buscador Predictivo aplicado aquí)
function renderMinerals(list) {
    const container = document.getElementById('minerals-list');
    container.innerHTML = '';

    list.forEach(mineral => {
        const price = state.market.prices[mineral.symbol] || 0;
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h4>${mineral.name}</h4>
            <p>💎 Dureza: ${mineral.mohs} Mohs</p>
            <p>💰 Precio: <strong>${state.currentCurrency} ${price}</strong></p>
            <p>📦 Stock: <span class="${mineral.stock < 5 ? 'text-danger' : ''}">${mineral.stock}</span></p>
            <button onclick="handlePurchase(${mineral.id})" class="primary-btn" ${mineral.stock <= 0 ? 'disabled' : ''}>
                ${mineral.stock > 0 ? 'Comprar' : 'Sin Stock'}
            </button>
        `;
        container.appendChild(card);
    });
}

// 5. Lógica de Compra (Exponemos a window para el onclick)
window.handlePurchase = function(id) {
    const mineral = state.inventory.find(m => m.id === id);
    
    if (mineral && mineral.stock > 0) {
        mineral.stock--; // Simulación de stock real
        
        // Guardar en Carrito (Persistencia compleja)
        const cart = MineralStore.getCart();
        const existing = cart.find(item => item.id === id);
        
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...mineral, quantity: 1, priceAtPurchase: state.market.prices[mineral.symbol] });
        }
        
        localStorage.setItem('trading_cart', JSON.stringify(cart));
        MineralStore.saveInventory(state.inventory);
        updateUI();
    }
};

// 6. Configuración de Listeners (Filtros y Divisas)
function setupEventListeners() {
    // Cambio de Divisa
    document.getElementById('currency-select').addEventListener('change', async (e) => {
        state.currentCurrency = e.target.value;
        state.market = await MineralAPI.fetchMarketData(state.currentCurrency);
        updateUI();
    });

    // Buscador Predictivo + Filtro Mohs
    const searchInput = document.getElementById('search-input');
    const mohsFilter = document.getElementById('filter-mohs');

    const filterAll = () => {
        const term = searchInput.value;
        const mohsLevel = mohsFilter.value;
        
        let filtered = MineralUtils.search(state.inventory, term);
        
        if (mohsLevel !== 'all') {
            filtered = filtered.filter(m => {
                if (mohsLevel === 'low') return m.mohs <= 3;
                if (mohsLevel === 'mid') return m.mohs > 3 && m.mohs < 7;
                if (mohsLevel === 'high') return m.mohs >= 7;
                return true;
            });
        }
        renderMinerals(filtered);
    };

    searchInput.addEventListener('input', filterAll);
    mohsFilter.addEventListener('change', filterAll);

    // Limpiar Cartera
    document.getElementById('clear-btn').addEventListener('click', () => {
        localStorage.removeItem('trading_cart');
        updateUI();
    });
}

// Arrancar
document.addEventListener('DOMContentLoaded', initApp);


//------------------------------------------------


// js/main.js (Continuación)

/**
 * Función para renderizar los minerales en el mercado
 */
function renderMinerals(list) {
    const container = document.getElementById('minerals-list');
    container.innerHTML = '';

    list.forEach(mineral => {
        const price = state.market.prices[mineral.symbol] || 0;
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h4>${mineral.name}</h4>
            <p><strong>Dureza:</strong> ${mineral.mohs} Mohs</p>
            <p><strong>Precio:</strong> ${state.currentCurrency} ${price}</p>
            <p><strong>Stock:</strong> <span id="stock-${mineral.id}">${mineral.stock}</span></p>
            <button 
                onclick="addToCart(${mineral.id})" 
                class="primary-btn" 
                ${mineral.stock <= 0 ? 'disabled' : ''}>
                ${mineral.stock > 0 ? 'Comprar Activo' : 'Agotado'}
            </button>
        `;
        container.appendChild(card);
    });
}

/**
 * Lógica de compra: Resta stock y añade al objeto complejo del carrito
 */
window.addToCart = function(id) {
    const mineral = state.inventory.find(m => m.id === id);
    
    if (mineral && mineral.stock > 0) {
        // 1. Simulación de Stock Real: Disminuye visualmente y en el estado
        mineral.stock--;
        
        // 2. Gestión del Carrito (Objeto Complejo)
        const cart = MineralStore.getCart();
        const itemInCart = cart.find(item => item.id === id);

        if (itemInCart) {
            itemInCart.quantity++;
        } else {
            // Guardamos el objeto con el precio del momento de compra
            cart.push({
                ...mineral,
                quantity: 1,
                purchasePrice: state.market.prices[mineral.symbol]
            });
        }

        // 3. Persistencia
        MineralStore.saveInventory(state.inventory);
        localStorage.setItem('trading_cart', JSON.stringify(cart));
        
        // 4. Actualizar UI
        updateUI();
    }
};

/**
 * Calcula y muestra los totales (Subtotal, Comisión, Impuestos)
 */
function updateTotals() {
    const cart = JSON.parse(localStorage.getItem('trading_cart')) || [];
    const totals = MineralUtils.calculateInvoice(
        cart, 
        state.market.prices, 
        1 // El precio ya viene convertido de la API
    );

    document.getElementById('subtotal-val').innerText = `${state.currentCurrency} ${totals.subtotal}`;
    document.getElementById('commission-val').innerText = `${state.currentCurrency} ${totals.commission}`;
    
    // Cálculo de impuestos (15%)
    const tax = (parseFloat(totals.subtotal) * 0.15).toFixed(2);
    document.getElementById('tax-val').innerText = `${state.currentCurrency} ${tax}`;
    
    // Total Final
    const finalTotal = (parseFloat(totals.total) + parseFloat(tax)).toFixed(2);
    document.getElementById('total-val').innerText = `${state.currentCurrency} ${finalTotal}`;

    // Habilitar botón si hay items
    document.getElementById('checkout-btn').disabled = cart.length === 0;
}

//---------------------------------------------


// Dentro de setupEventListeners()
const checkoutBtn = document.getElementById('checkout-btn');

checkoutBtn.addEventListener('click', () => {
    const cart = JSON.parse(localStorage.getItem('trading_cart')) || [];
    
    if (cart.length > 0) {
        // Simulamos el procesamiento de la orden
        alert(`🚀 ¡Orden procesada con éxito!\nHas invertido en ${cart.length} activos minerales.`);
        
        // 1. Limpiamos el carrito después de la compra
        localStorage.removeItem('trading_cart');
        
        // 2. Aquí podrías enviar los datos a un servidor si tuviéramos backend
        console.log("Transacción finalizada:", cart);
        
        // 3. Refrescar la UI
        updateUI();
    }
});