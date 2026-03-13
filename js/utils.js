// js/utils.js
const MineralUtils = {
    // Búsqueda predictiva usando .filter()
    search: function(list, term) {
        return list.filter(item => 
            item.name.toLowerCase().includes(term.toLowerCase())
        );
    },

    // Cálculo de comisiones usando .reduce()
    calculateInvoice: function(cart, currentPrices, exchangeRate) {
        const subtotal = cart.reduce((total, item) => {
            const price = currentPrices[item.symbol] || 0;
            return total + (price * exchangeRate * item.quantity);
        }, 0);

        const commission = subtotal * 0.02; // 2% plataforma
        return {
            subtotal: subtotal.toFixed(2),
            commission: commission.toFixed(2),
            total: (subtotal + commission).toFixed(2)
        };
    }
};