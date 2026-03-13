// js/store.js
const MineralStore = {
    initialMinerals: [
        { id: 1, name: "Oro", mohs: 2.5, crystal: "Isométrico", stock: 100, symbol: "XAU" },
        { id: 2, name: "Plata", mohs: 2.7, crystal: "Isométrico", stock: 250, symbol: "XAG" },
        { id: 3, name: "Diamante", mohs: 10, crystal: "Cúbico", stock: 15, symbol: "DIAM" }
    ],

    getInventory: function() {
        const saved = localStorage.getItem('mineral_inventory');
        return saved ? JSON.parse(saved) : this.initialMinerals;
    },

    saveInventory: function(inventory) {
        localStorage.setItem('mineral_inventory', JSON.stringify(inventory));
    },

    getCart: function() {
        const cart = localStorage.getItem('trading_cart');
        return cart ? JSON.parse(cart) : [];
    }
};