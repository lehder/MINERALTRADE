# 💎 Mineral Trading System - Pro Dashboard

Este proyecto es una interfaz avanzada de trading de minerales desarrollada íntegramente con **Vanilla JavaScript**, diseñada para simular un entorno profesional de intercambio de activos. La aplicación integra datos financieros reales, gestión de inventario persistente y visualización de datos técnicos.

---

## 🚀 Características Principales

### 📈 Mercado en Tiempo Real (Doble Integración API)
El sistema sincroniza dinámicamente los precios de mercado:
- **Divisas:** Integración con `ExchangeRate-API` para obtener tipos de cambio en vivo.
- **Metales:** Simulación de cotizaciones base para Oro, Plata, Diamante y Cuarzo.
- **Conversión Dinámica:** El usuario puede cambiar de divisa (USD, EUR, MXN, GBP) y todos los precios se recalculan instantáneamente basándose en la tasa actual.

### 📦 Gestión de Inventario y Trading
- **Simulación de Stock Real:** Cada activo tiene una cantidad limitada. Al realizar una compra, el stock disminuye visualmente y se bloquea la venta al agotarse.
- **Persistencia con Objetos Complejos:** Utiliza `LocalStorage` para almacenar el estado del inventario y la cartera de inversión del usuario (JSON), permitiendo que los datos sobrevivan al cierre del navegador.
- **Motor de Comisiones:** Lógica programada para calcular automáticamente:
    - Subtotal de operación.
    - **Comisión de plataforma (2%)**.
    - **Impuestos (15%)**.

### 🔍 Buscador y Filtros Técnicos
- **Búsqueda Predictiva:** Implementada mediante filtrado de arreglos de alto rendimiento (`.filter` y `.includes`) que reacciona mientras el usuario escribe.
- **Filtros por Propiedades:** Clasificación de activos según su dureza en la **Escala de Mohs** (Baja, Media, Alta).

### 📊 Análisis de Tendencias
- **Visualización:** Integración de la librería `Chart.js` para renderizar un gráfico de líneas que muestra la volatilidad y evolución del precio de los activos en la última semana.

---

## 🛠️ Stack Tecnológico

- **HTML5:** Estructura semántica avanzada y uso de `Canvas` para gráficos.
- **CSS3:** Diseño responsivo basado en **CSS Grid** y **Flexbox**, siguiendo una estética de "Dark Mode" profesional.
- **JavaScript (ES6+):** Implementación modular mediante el patrón de diseño de **Namespaces** para evitar contaminación del scope global.
- **Librerías Externas:** [Chart.js](https://www.chartjs.org/) para el motor de gráficos.

---

## ⚙️ Instalación y Configuración

1. **Clonación:** Descarga o clona este repositorio en tu máquina local.
2. **API Key:**
   - Regístrate de forma gratuita en [ExchangeRate-API](https://www.exchangerate-api.com/).
   - Abre el archivo `js/api.js`.
   - Reemplaza `TU_API_KEY_AQUI` con tu clave personal.
3. **Ejecución:** - Debido a las políticas de seguridad de los navegadores (CORS) para peticiones `fetch`, se recomienda abrir el proyecto utilizando un servidor local (ej. la extensión **Live Server** de VS Code).

---

## 👨‍💻 Arquitectura de Archivos

```text
/mineral-trading-app
│
├── index.html          # Estructura principal y carga de scripts
├── style.css           # Estilos globales y layout de trading
├── README.md           # Documentación general del proyecto
├── step-by-step.md     # Bitácora técnica de desarrollo
│
└── /js                 # Lógica de la aplicación
    ├── store.js        # Gestión de LocalStorage e inventario inicial
    ├── api.js          # Consumo de servicios externos y lógica de conversión
    ├── utils.js        # Algoritmos de filtrado y motores de cálculo
    ├── chart-logic.js  # Configuración y renderizado de Chart.js
    └── main.js         # Orquestador y controlador de eventos de la UI

-----------English.


# 💎 Mineral Trading System - Pro Dashboard

This project is an advanced mineral trading interface developed entirely with **Vanilla JavaScript**. It is designed to simulate a professional asset exchange environment, integrating real-world financial data, persistent inventory management, and technical data visualization.

---

## 🚀 Key Features

### 📈 Real-Time Market (Dual API Integration)
The system dynamically synchronizes market prices:
- **Currencies:** Integrated with `ExchangeRate-API` for live exchange rates.
- **Metals:** Simulated base quotes for Gold, Silver, Diamond, and Quartz.
- **Dynamic Conversion:** Users can switch currencies (USD, EUR, MXN, GBP), and all prices are instantly recalculated based on the current rate.

### 📦 Inventory & Trading Management
- **Real Stock Simulation:** Each asset has a limited quantity. Upon purchase, the stock decreases visually, and sales are blocked once depleted.
- **Complex Object Persistence:** Uses `LocalStorage` to store the inventory state and the user's investment portfolio (JSON), ensuring data persists even after closing the browser.
- **Commission Engine:** Programmed logic to automatically calculate:
    - Transaction subtotal.
    - **Platform commission (2%)**.
    - **Taxes (15%)**.

### 🔍 Predictive Search & Technical Filters
- **Predictive Search:** Implemented using high-performance array filtering (`.filter` and `.includes`) that reacts in real-time as the user types.
- **Property Filters:** Asset classification based on the **Mohs Hardness Scale** (Low, Mid, High).

### 📊 Trend Analysis
- **Visualization:** Integration of the `Chart.js` library to render a line chart showing the volatility and price evolution of assets over the last week.

---

## 🛠️ Tech Stack

- **HTML5:** Advanced semantic structure and `Canvas` usage for graphics.
- **CSS3:** Responsive design based on **CSS Grid** and **Flexbox**, following a professional "Dark Mode" aesthetic.
- **JavaScript (ES6+):** Modular implementation using the **Namespace** design pattern to avoid global scope pollution.
- **External Libraries:** [Chart.js](https://www.chartjs.org/) for the charting engine.

---

## ⚙️ Installation & Setup

1. **Cloning:** Download or clone this repository to your local machine.
2. **API Key:**
   - Register for free at [ExchangeRate-API](https://www.exchangerate-api.com/).
   - Open the `js/api.js` file.
   - Replace `YOUR_API_KEY_HERE` with your personal key.
3. **Execution:** Due to browser security policies (CORS) for `fetch` requests, it is recommended to open the project using a local server (e.g., the **Live Server** extension in VS Code).

---

## 👨‍💻 File Architecture

```text
/mineral-trading-app
│
├── index.html          # Main structure and script loading
├── style.css           # Global styles and trading layout
├── README.md           # General project documentation
├── step-by-step.md     # Technical development log
│
└── /js                 # Application logic
    ├── store.js        # LocalStorage management and initial inventory
    ├── api.js          # External service consumption and conversion logic
    ├── utils.js        # Filtering algorithms and calculation engines
    ├── chart-logic.js  # Chart.js configuration and rendering
    └── main.js         # UI Orchestrator and event controller    