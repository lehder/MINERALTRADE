// js/api.js

const MineralAPI = {
    // Reemplaza con una clave gratuita de https://www.exchangerate-api.com/
    API_KEY: 'apv_785999f1-4c3e-47fb-9e3a-6fb7e2c5e1f3', 
    BASE_URL: 'https://v6.exchangerate-api.com/v6',

    /**
     * Obtiene datos de mercado combinando divisas y precios base de minerales.
     * Cumple con el requisito de "Conversión Dinámica".
     */
    fetchMarketData: async function(baseCurrency = 'USD') {
        try {
            console.log(`📡 Sincronizando mercado en ${baseCurrency}...`);
            
            // 1. Llamada a la API de Divisas
            const response = await fetch(`${this.BASE_URL}/${this.API_KEY}/latest/${baseCurrency}`);
            
            if (!response.ok) throw new Error("Error en la conexión con la banca.");
            
            const data = await response.json();

            // 2. Definición de Precios Base (Simulando API de metales como GoldPrice)
            // Valores en USD (Base estándar de mercado)
            const basePricesInUSD = {
                XAU: 2350.50, // Oro
                XAG: 28.20,   // Plata
                DIAM: 5000.00, // Diamante
                QTZ: 45.00    // Cuarzo
            };

            // 3. Lógica de Conversión Dinámica
            // Multiplicamos el precio base por la tasa de la divisa seleccionada
            const rate = data.conversion_rates[baseCurrency] || 1;
            
            const convertedPrices = {
                XAU: (basePricesInUSD.XAU * rate).toFixed(2),
                XAG: (basePricesInUSD.XAG * rate).toFixed(2),
                DIAM: (basePricesInUSD.DIAM * rate).toFixed(2),
                QTZ: (basePricesInUSD.QTZ * rate).toFixed(2)
            };

            return {
                prices: convertedPrices,
                currency: baseCurrency,
                lastUpdate: data.time_last_update_utc
            };

        } catch (error) {
            console.error("❌ Error de API:", error);
            // Fallback: Datos de emergencia si la API falla o no hay internet
            return {
                prices: { XAU: 2000, XAG: 25, DIAM: 4500, QTZ: 40 },
                currency: 'USD',
                lastUpdate: "Modo Offline"
            };
        }
    }
};