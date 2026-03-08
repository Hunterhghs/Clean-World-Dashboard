// ===== GLOBAL CHART CONFIG =====
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 11;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.pointStyleWidth = 8;
Chart.defaults.plugins.legend.labels.padding = 16;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.95)';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.plugins.tooltip.titleFont = { weight: '600', size: 12 };
Chart.defaults.plugins.tooltip.bodyFont = { size: 11 };
Chart.defaults.elements.point.radius = 3;
Chart.defaults.elements.point.hoverRadius = 5;
Chart.defaults.elements.line.tension = 0.35;
Chart.defaults.elements.bar.borderRadius = 4;

const COLORS = {
    green: '#34d399',
    blue: '#60a5fa',
    purple: '#a78bfa',
    amber: '#fbbf24',
    rose: '#fb7185',
    teal: '#2dd4bf',
    indigo: '#818cf8',
    emerald: '#10b981',
    cyan: '#22d3ee',
    orange: '#fb923c',
    lime: '#a3e635',
    sky: '#38bdf8',
    red: '#ef4444',
    pink: '#f472b6',
};

function alpha(hex, a) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
}

function gradient(ctx, hex) {
    const g = ctx.createLinearGradient(0, 0, 0, 280);
    g.addColorStop(0, alpha(hex, 0.25));
    g.addColorStop(1, alpha(hex, 0.01));
    return g;
}

// ===== TAB NAVIGATION =====
const tabs = document.querySelectorAll('.sheet-tab');
const sheets = document.querySelectorAll('.sheet');
const chartInstances = {};

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        sheets.forEach(s => s.classList.remove('active'));
        tab.classList.add('active');
        const sheetId = 'sheet-' + tab.dataset.sheet;
        document.getElementById(sheetId).classList.add('active');
        initSheetCharts(tab.dataset.sheet);
    });
});

// ===== LAZY CHART INITIALIZATION =====
const initialized = new Set();

function initSheetCharts(sheetName) {
    if (initialized.has(sheetName)) return;
    initialized.add(sheetName);
    switch (sheetName) {
        case 'overview': initOverview(); break;
        case 'energy': initEnergy(); break;
        case 'emissions': initEmissions(); break;
        case 'pollution': initPollution(); break;
        case 'cleantech': initCleantech(); break;
        case 'biodiversity': initBiodiversity(); break;
        case 'policy': initPolicy(); break;
    }
}

// Init overview on load
initSheetCharts('overview');

// ===== OVERVIEW CHARTS =====
function initOverview() {
    // Energy Mix Stacked Area
    const years = ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'];
    const ctx1 = document.getElementById('overviewEnergyMix').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                { label: 'Coal', data: [39, 38, 38, 38, 36, 35, 36, 36, 35, 34, 33], backgroundColor: alpha(COLORS.red, 0.5), borderColor: COLORS.red, fill: true, borderWidth: 1.5 },
                { label: 'Gas', data: [23, 23, 23, 23, 24, 23, 23, 22, 22, 22, 21], backgroundColor: alpha(COLORS.orange, 0.5), borderColor: COLORS.orange, fill: true, borderWidth: 1.5 },
                { label: 'Nuclear', data: [11, 10, 10, 10, 10, 10, 10, 10, 9, 9, 9], backgroundColor: alpha(COLORS.purple, 0.4), borderColor: COLORS.purple, fill: true, borderWidth: 1.5 },
                { label: 'Hydro', data: [16, 16, 16, 16, 16, 17, 16, 15, 15, 15, 15], backgroundColor: alpha(COLORS.blue, 0.5), borderColor: COLORS.blue, fill: true, borderWidth: 1.5 },
                { label: 'Wind', data: [4, 4, 5, 5, 6, 6, 7, 7, 8, 9, 10], backgroundColor: alpha(COLORS.teal, 0.5), borderColor: COLORS.teal, fill: true, borderWidth: 1.5 },
                { label: 'Solar', data: [1, 2, 2, 3, 3, 4, 4, 5, 6, 7, 8], backgroundColor: alpha(COLORS.amber, 0.5), borderColor: COLORS.amber, fill: true, borderWidth: 1.5 },
                { label: 'Other Renewables', data: [6, 7, 6, 5, 5, 5, 4, 5, 5, 4, 4], backgroundColor: alpha(COLORS.lime, 0.4), borderColor: COLORS.lime, fill: true, borderWidth: 1.5 },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { stacked: true, max: 100, ticks: { callback: v => v + '%' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Temperature Anomaly
    const ctx2 = document.getElementById('overviewTempAnomaly').getContext('2d');
    const tempData = [0.76, 0.80, 0.84, 0.91, 0.99, 0.98, 1.01, 0.86, 0.88, 1.02, 1.17, 1.18, 1.14, 1.17, 1.29, 1.23, 1.28];
    const tempYears = ['2009','2010','2011','2012','2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'];
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: tempYears,
            datasets: [{
                label: 'Temperature Anomaly (°C)',
                data: tempData,
                backgroundColor: tempData.map(v => v > 1.1 ? alpha(COLORS.red, 0.7) : v > 0.9 ? alpha(COLORS.orange, 0.7) : alpha(COLORS.amber, 0.7)),
                borderColor: tempData.map(v => v > 1.1 ? COLORS.red : v > 0.9 ? COLORS.orange : COLORS.amber),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => ctx.parsed.y.toFixed(2) + '°C' } }
            },
            scales: {
                y: { beginAtZero: true, ticks: { callback: v => v + '°C' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Investment
    const ctx3 = document.getElementById('overviewInvestment').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [{
                label: 'Clean Energy Investment ($T)',
                data: [0.68, 0.72, 0.78, 0.92, 1.11, 1.38, 1.58, 1.77],
                backgroundColor: gradient(ctx3, COLORS.green),
                borderColor: COLORS.green,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => '$' + ctx.parsed.y.toFixed(2) + 'T' } }
            },
            scales: {
                y: { beginAtZero: true, ticks: { callback: v => '$' + v + 'T' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Region Scores
    const ctx4 = document.getElementById('overviewRegionScore').getContext('2d');
    new Chart(ctx4, {
        type: 'radar',
        data: {
            labels: ['Clean Energy', 'Air Quality', 'Waste Mgmt', 'Water Quality', 'Biodiversity', 'Policy'],
            datasets: [
                { label: 'Europe', data: [82, 75, 78, 85, 68, 88], borderColor: COLORS.blue, backgroundColor: alpha(COLORS.blue, 0.1), borderWidth: 2, pointBackgroundColor: COLORS.blue },
                { label: 'Asia-Pacific', data: [58, 42, 51, 55, 52, 62], borderColor: COLORS.amber, backgroundColor: alpha(COLORS.amber, 0.1), borderWidth: 2, pointBackgroundColor: COLORS.amber },
                { label: 'Americas', data: [64, 68, 62, 72, 61, 65], borderColor: COLORS.green, backgroundColor: alpha(COLORS.green, 0.1), borderWidth: 2, pointBackgroundColor: COLORS.green },
                { label: 'Africa', data: [35, 38, 28, 42, 55, 40], borderColor: COLORS.rose, backgroundColor: alpha(COLORS.rose, 0.1), borderWidth: 2, pointBackgroundColor: COLORS.rose },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { stepSize: 20, color: '#64748b', backdropColor: 'transparent' },
                    grid: { color: 'rgba(255,255,255,0.06)' },
                    angleLines: { color: 'rgba(255,255,255,0.06)' },
                    pointLabels: { color: '#94a3b8', font: { size: 11 } }
                }
            }
        }
    });
}

// ===== ENERGY CHARTS =====
function initEnergy() {
    const years = ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'];

    // Capacity Growth
    const ctx1 = document.getElementById('energyCapacity').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                { label: 'Solar PV', data: [230, 305, 400, 510, 620, 740, 870, 1030, 1150, 1300, 1418], borderColor: COLORS.amber, backgroundColor: alpha(COLORS.amber, 0.1), fill: true, borderWidth: 2 },
                { label: 'Wind', data: [430, 480, 530, 590, 650, 720, 780, 840, 890, 940, 981], borderColor: COLORS.teal, backgroundColor: alpha(COLORS.teal, 0.1), fill: true, borderWidth: 2 },
                { label: 'Hydro', data: [1070, 1090, 1110, 1130, 1150, 1170, 1195, 1210, 1230, 1250, 1270], borderColor: COLORS.blue, backgroundColor: alpha(COLORS.blue, 0.05), fill: true, borderWidth: 2 },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { ticks: { callback: v => v + ' GW' } },
                x: { grid: { display: false } }
            }
        }
    });

    // LCOE
    const ctx2 = document.getElementById('energyLCOE').getContext('2d');
    new Chart(ctx2, {
        type: 'line',
        data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [
                { label: 'Solar PV', data: [0.118, 0.10, 0.086, 0.075, 0.065, 0.057, 0.052, 0.049, 0.048, 0.046, 0.044], borderColor: COLORS.amber, borderWidth: 2, pointBackgroundColor: COLORS.amber },
                { label: 'Onshore Wind', data: [0.075, 0.070, 0.063, 0.058, 0.053, 0.048, 0.046, 0.045, 0.044, 0.043, 0.042], borderColor: COLORS.teal, borderWidth: 2, pointBackgroundColor: COLORS.teal },
                { label: 'Coal', data: [0.065, 0.066, 0.068, 0.072, 0.075, 0.078, 0.085, 0.095, 0.098, 0.101, 0.105], borderColor: COLORS.red, borderWidth: 2, borderDash: [6, 3], pointBackgroundColor: COLORS.red },
                { label: 'Gas (CCGT)', data: [0.055, 0.058, 0.060, 0.062, 0.065, 0.060, 0.070, 0.082, 0.078, 0.075, 0.073], borderColor: COLORS.orange, borderWidth: 2, borderDash: [6, 3], pointBackgroundColor: COLORS.orange },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { ticks: { callback: v => '$' + v.toFixed(3) } },
                x: { grid: { display: false } }
            }
        }
    });

    // Top Countries
    const ctx3 = document.getElementById('energyCountries').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['China', 'USA', 'India', 'Brazil', 'Germany', 'Canada', 'Japan', 'UK', 'France', 'Australia'],
            datasets: [{
                label: 'Renewable Capacity (GW)',
                data: [1280, 420, 310, 195, 152, 110, 98, 82, 68, 55],
                backgroundColor: [COLORS.green, COLORS.blue, COLORS.amber, COLORS.teal, COLORS.purple, COLORS.rose, COLORS.indigo, COLORS.cyan, COLORS.orange, COLORS.lime].map(c => alpha(c, 0.7)),
                borderColor: [COLORS.green, COLORS.blue, COLORS.amber, COLORS.teal, COLORS.purple, COLORS.rose, COLORS.indigo, COLORS.cyan, COLORS.orange, COLORS.lime],
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { callback: v => v + ' GW' } },
                y: { grid: { display: false } }
            }
        }
    });

    // Energy Storage
    const ctx4 = document.getElementById('energyStorage').getContext('2d');
    new Chart(ctx4, {
        type: 'bar',
        data: {
            labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [{
                label: 'Battery Storage (GWh)',
                data: [8, 12, 20, 32, 52, 85, 120, 165],
                backgroundColor: gradient(ctx4, COLORS.purple),
                borderColor: COLORS.purple,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { ticks: { callback: v => v + ' GWh' } },
                x: { grid: { display: false } }
            }
        }
    });
}

// ===== EMISSIONS CHARTS =====
function initEmissions() {
    const ctx1 = document.getElementById('emissionsTrend').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ['2000', '2002', '2004', '2006', '2008', '2010', '2012', '2014', '2016', '2018', '2020', '2022', '2024', '2025'],
            datasets: [{
                label: 'Global CO₂ (Gt)',
                data: [24.5, 25.2, 27.1, 29.0, 30.2, 31.5, 32.7, 33.0, 33.4, 34.2, 32.3, 35.8, 36.5, 36.8],
                borderColor: COLORS.amber,
                backgroundColor: gradient(ctx1, COLORS.amber),
                fill: true,
                borderWidth: 2.5,
                pointBackgroundColor: COLORS.amber,
            }, {
                label: '1.5°C Pathway',
                data: [24.5, 25.0, 25.5, 26.0, 26.5, 27.0, 27.0, 26.5, 25.5, 24.0, 22.0, 19.5, 16.5, 15.0],
                borderColor: COLORS.green,
                borderWidth: 2,
                borderDash: [6, 3],
                pointRadius: 0,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { ticks: { callback: v => v + ' Gt' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Emissions by Sector
    const ctx2 = document.getElementById('emissionsSector').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Energy & Heat', 'Transport', 'Industry', 'Buildings', 'Agriculture', 'Land Use', 'Other'],
            datasets: [{
                data: [31, 16, 21, 6, 12, 11, 3],
                backgroundColor: [COLORS.red, COLORS.orange, COLORS.purple, COLORS.blue, COLORS.green, COLORS.teal, COLORS.indigo].map(c => alpha(c, 0.75)),
                borderColor: [COLORS.red, COLORS.orange, COLORS.purple, COLORS.blue, COLORS.green, COLORS.teal, COLORS.indigo],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '55%',
            plugins: {
                legend: { position: 'bottom', labels: { padding: 12 } },
                tooltip: { callbacks: { label: ctx => ctx.label + ': ' + ctx.parsed + '%' } }
            }
        }
    });

    // Top Emitters Bubble
    const ctx3 = document.getElementById('emissionsCountries').getContext('2d');
    new Chart(ctx3, {
        type: 'bubble',
        data: {
            datasets: [
                { label: 'China', data: [{ x: 8.0, y: 11.9, r: 28 }], backgroundColor: alpha(COLORS.red, 0.6), borderColor: COLORS.red },
                { label: 'USA', data: [{ x: 14.4, y: 4.7, r: 18 }], backgroundColor: alpha(COLORS.blue, 0.6), borderColor: COLORS.blue },
                { label: 'India', data: [{ x: 2.0, y: 2.9, r: 16 }], backgroundColor: alpha(COLORS.amber, 0.6), borderColor: COLORS.amber },
                { label: 'EU', data: [{ x: 6.1, y: 2.8, r: 14 }], backgroundColor: alpha(COLORS.purple, 0.6), borderColor: COLORS.purple },
                { label: 'Russia', data: [{ x: 12.1, y: 1.7, r: 11 }], backgroundColor: alpha(COLORS.teal, 0.6), borderColor: COLORS.teal },
                { label: 'Japan', data: [{ x: 8.5, y: 1.0, r: 9 }], backgroundColor: alpha(COLORS.indigo, 0.6), borderColor: COLORS.indigo },
                { label: 'S. Korea', data: [{ x: 12.8, y: 0.6, r: 7 }], backgroundColor: alpha(COLORS.orange, 0.6), borderColor: COLORS.orange },
                { label: 'Brazil', data: [{ x: 2.2, y: 0.5, r: 7 }], backgroundColor: alpha(COLORS.green, 0.6), borderColor: COLORS.green },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                x: { title: { display: true, text: 'Per Capita (t CO₂)', color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.04)' } },
                y: { title: { display: true, text: 'Total (Gt CO₂)', color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.04)' } }
            }
        }
    });

    // CCS Growth
    const ctx4 = document.getElementById('emissionsCCS').getContext('2d');
    new Chart(ctx4, {
        type: 'bar',
        data: {
            labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [{
                label: 'CCS (MtCO₂)',
                data: [3, 5, 7, 10, 15, 25, 35, 48],
                backgroundColor: gradient(ctx4, COLORS.teal),
                borderColor: COLORS.teal,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { ticks: { callback: v => v + ' Mt' } },
                x: { grid: { display: false } }
            }
        }
    });
}

// ===== POLLUTION CHARTS =====
function initPollution() {
    // PM2.5 by Region
    const ctx1 = document.getElementById('pollutionPM25').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['South Asia', 'Middle East', 'Sub-Saharan Africa', 'East Asia', 'Southeast Asia', 'Latin America', 'Eastern Europe', 'Western Europe', 'North America', 'Oceania'],
            datasets: [{
                label: 'PM2.5 (µg/m³)',
                data: [58, 48, 42, 38, 32, 22, 18, 12, 10, 7],
                backgroundColor: [COLORS.red, COLORS.orange, COLORS.amber, COLORS.rose, COLORS.purple, COLORS.blue, COLORS.teal, COLORS.green, COLORS.emerald, COLORS.cyan].map(c => alpha(c, 0.7)),
                borderColor: [COLORS.red, COLORS.orange, COLORS.amber, COLORS.rose, COLORS.purple, COLORS.blue, COLORS.teal, COLORS.green, COLORS.emerald, COLORS.cyan],
                borderWidth: 1
            }, {
                label: 'WHO Guideline',
                data: Array(10).fill(5),
                type: 'line',
                borderColor: COLORS.green,
                borderWidth: 2,
                borderDash: [6, 3],
                pointRadius: 0,
                fill: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { ticks: { callback: v => v + ' µg/m³' } },
                x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 45, font: { size: 10 } } }
            }
        }
    });

    // Ocean Plastic
    const ctx2 = document.getElementById('pollutionPlastic').getContext('2d');
    new Chart(ctx2, {
        type: 'line',
        data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [
                { label: 'Plastic Entering Oceans (Mt)', data: [9.1, 9.5, 9.8, 10.2, 10.8, 10.3, 10.5, 10.1, 9.8, 9.4, 8.9], borderColor: COLORS.blue, backgroundColor: gradient(ctx2, COLORS.blue), fill: true, borderWidth: 2.5 },
                { label: 'Plastic Recovered (Mt)', data: [0.2, 0.3, 0.4, 0.5, 0.7, 0.9, 1.2, 1.6, 2.1, 2.8, 3.5], borderColor: COLORS.green, borderWidth: 2, pointBackgroundColor: COLORS.green }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { ticks: { callback: v => v + ' Mt' } },
                x: { grid: { display: false } }
            }
        }
    });

    // AQI Trend
    const ctx3 = document.getElementById('pollutionAQI').getContext('2d');
    new Chart(ctx3, {
        type: 'line',
        data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [
                { label: 'Global Average AQI', data: [95, 92, 90, 88, 86, 78, 82, 80, 77, 74, 72], borderColor: COLORS.amber, backgroundColor: gradient(ctx3, COLORS.amber), fill: true, borderWidth: 2.5 },
                { label: 'Good Threshold', data: Array(11).fill(50), borderColor: COLORS.green, borderWidth: 1.5, borderDash: [4, 4], pointRadius: 0 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { reverse: false },
                x: { grid: { display: false } }
            }
        }
    });

    // Water Stress
    const ctx4 = document.getElementById('pollutionWater').getContext('2d');
    new Chart(ctx4, {
        type: 'bar',
        data: {
            labels: ['Middle East', 'Central Asia', 'South Asia', 'North Africa', 'East Asia', 'SE Asia', 'Southern Europe', 'Americas', 'Northern Europe'],
            datasets: [{
                label: 'Water Stress (%)',
                data: [82, 65, 58, 72, 42, 28, 35, 18, 8],
                backgroundColor: function(ctx) {
                    const v = ctx.parsed?.y || 0;
                    return v > 60 ? alpha(COLORS.red, 0.7) : v > 40 ? alpha(COLORS.orange, 0.7) : v > 20 ? alpha(COLORS.amber, 0.7) : alpha(COLORS.green, 0.7);
                },
                borderColor: function(ctx) {
                    const v = ctx.parsed?.y || 0;
                    return v > 60 ? COLORS.red : v > 40 ? COLORS.orange : v > 20 ? COLORS.amber : COLORS.green;
                },
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { max: 100, ticks: { callback: v => v + '%' } },
                x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 45, font: { size: 10 } } }
            }
        }
    });
}

// ===== CLEANTECH CHARTS =====
function initCleantech() {
    // EV Sales
    const ctx1 = document.getElementById('cleantechEV').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [
                { label: 'BEV', data: [1.3, 1.6, 2.1, 4.5, 7.3, 9.5, 12.8, 16.2], backgroundColor: alpha(COLORS.green, 0.7), borderColor: COLORS.green, borderWidth: 1 },
                { label: 'PHEV', data: [0.7, 0.8, 1.0, 1.9, 2.9, 3.8, 5.1, 6.3], backgroundColor: alpha(COLORS.blue, 0.7), borderColor: COLORS.blue, borderWidth: 1 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { stacked: true, ticks: { callback: v => v + 'M' } },
                x: { stacked: true, grid: { display: false } }
            }
        }
    });

    // Green Hydrogen
    const ctx2 = document.getElementById('cleantechHydrogen').getContext('2d');
    new Chart(ctx2, {
        type: 'line',
        data: {
            labels: ['2020', '2021', '2022', '2023', '2024', '2025', '2026P', '2027P', '2028P', '2030P'],
            datasets: [{
                label: 'Green H₂ Production (Mt)',
                data: [0.04, 0.06, 0.1, 0.18, 0.35, 0.6, 1.1, 1.8, 2.8, 5.5],
                borderColor: COLORS.teal,
                backgroundColor: gradient(ctx2, COLORS.teal),
                fill: true,
                borderWidth: 2.5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { ticks: { callback: v => v + ' Mt' } },
                x: { grid: { display: false } }
            }
        }
    });

    // VC Funding
    const ctx3 = document.getElementById('cleantechVC').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['Energy Storage', 'Solar/Wind', 'EV & Mobility', 'Green H₂', 'Carbon Capture', 'Circular Economy', 'Agri-Tech', 'Smart Grid'],
            datasets: [{
                label: 'VC Funding ($B)',
                data: [28, 22, 35, 12, 8, 6, 9, 14],
                backgroundColor: [COLORS.purple, COLORS.amber, COLORS.green, COLORS.teal, COLORS.blue, COLORS.rose, COLORS.lime, COLORS.indigo].map(c => alpha(c, 0.7)),
                borderColor: [COLORS.purple, COLORS.amber, COLORS.green, COLORS.teal, COLORS.blue, COLORS.rose, COLORS.lime, COLORS.indigo],
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { callback: v => '$' + v + 'B' } },
                y: { grid: { display: false } }
            }
        }
    });

    // Battery Cost
    const ctx4 = document.getElementById('cleantechBattery').getContext('2d');
    new Chart(ctx4, {
        type: 'line',
        data: {
            labels: ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [{
                label: 'Battery Pack Cost ($/kWh)',
                data: [684, 588, 381, 295, 226, 185, 161, 140, 132, 151, 139, 128, 115],
                borderColor: COLORS.purple,
                backgroundColor: gradient(ctx4, COLORS.purple),
                fill: true,
                borderWidth: 2.5,
                pointBackgroundColor: COLORS.purple,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => '$' + ctx.parsed.y + '/kWh' } }
            },
            scales: {
                y: { ticks: { callback: v => '$' + v } },
                x: { grid: { display: false } }
            }
        }
    });
}

// ===== BIODIVERSITY CHARTS =====
function initBiodiversity() {
    // Living Planet Index
    const ctx1 = document.getElementById('bioLPI').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ['1970', '1975', '1980', '1985', '1990', '1995', '2000', '2005', '2010', '2015', '2020', '2025'],
            datasets: [{
                label: 'Living Planet Index',
                data: [100, 90, 82, 74, 66, 58, 50, 44, 39, 35, 32, 31],
                borderColor: COLORS.rose,
                backgroundColor: gradient(ctx1, COLORS.rose),
                fill: true,
                borderWidth: 2.5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { min: 0, max: 110 },
                x: { grid: { display: false } }
            }
        }
    });

    // Protected Areas
    const ctx2 = document.getElementById('bioProtected').getContext('2d');
    new Chart(ctx2, {
        type: 'line',
        data: {
            labels: ['2000', '2005', '2010', '2015', '2018', '2020', '2022', '2024', '2025', '2030T'],
            datasets: [
                { label: 'Protected Land (%)', data: [10.5, 12.0, 13.5, 14.7, 15.2, 15.8, 16.2, 16.8, 17.3, 30], borderColor: COLORS.green, borderWidth: 2, pointBackgroundColor: COLORS.green },
                { label: 'Protected Ocean (%)', data: [2.0, 2.8, 3.5, 4.8, 5.9, 6.5, 7.2, 7.8, 8.4, 30], borderColor: COLORS.blue, borderWidth: 2, pointBackgroundColor: COLORS.blue },
                { label: '30x30 Target', data: Array(10).fill(30), borderColor: COLORS.amber, borderWidth: 1.5, borderDash: [6, 3], pointRadius: 0 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { min: 0, max: 35, ticks: { callback: v => v + '%' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Deforestation
    const ctx3 = document.getElementById('bioDeforestation').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [{
                label: 'Tree Cover Loss (Mha)',
                data: [19.8, 20.3, 21.5, 22.0, 24.2, 25.8, 25.3, 22.8, 20.4, 18.9, 17.2],
                backgroundColor: function(ctx) {
                    const v = ctx.parsed?.y || 0;
                    return v > 22 ? alpha(COLORS.red, 0.7) : v > 20 ? alpha(COLORS.orange, 0.7) : alpha(COLORS.amber, 0.7);
                },
                borderColor: function(ctx) {
                    const v = ctx.parsed?.y || 0;
                    return v > 22 ? COLORS.red : v > 20 ? COLORS.orange : COLORS.amber;
                },
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { ticks: { callback: v => v + ' Mha' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Threatened Species
    const ctx4 = document.getElementById('bioSpecies').getContext('2d');
    new Chart(ctx4, {
        type: 'bar',
        data: {
            labels: ['Amphibians', 'Mammals', 'Birds', 'Reptiles', 'Fish', 'Insects', 'Plants', 'Corals'],
            datasets: [
                { label: 'Critically Endangered', data: [2600, 240, 230, 410, 680, 440, 1400, 240], backgroundColor: alpha(COLORS.red, 0.8), borderColor: COLORS.red, borderWidth: 1 },
                { label: 'Endangered', data: [1900, 540, 460, 630, 1200, 820, 3100, 380], backgroundColor: alpha(COLORS.orange, 0.7), borderColor: COLORS.orange, borderWidth: 1 },
                { label: 'Vulnerable', data: [1100, 580, 810, 520, 1800, 650, 5200, 190], backgroundColor: alpha(COLORS.amber, 0.6), borderColor: COLORS.amber, borderWidth: 1 },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { stacked: true },
                x: { stacked: true, grid: { display: false }, ticks: { font: { size: 10 } } }
            }
        }
    });
}

// ===== POLICY CHARTS =====
function initPolicy() {
    // Net-Zero Timeline
    const ctx1 = document.getElementById('policyNetZero').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['2030', '2035', '2040', '2045', '2050', '2060', '2070'],
            datasets: [{
                label: 'Nations with Net-Zero Target',
                data: [6, 8, 12, 18, 98, 14, 4],
                backgroundColor: [COLORS.green, COLORS.teal, COLORS.blue, COLORS.indigo, COLORS.purple, COLORS.amber, COLORS.orange].map(c => alpha(c, 0.7)),
                borderColor: [COLORS.green, COLORS.teal, COLORS.blue, COLORS.indigo, COLORS.purple, COLORS.amber, COLORS.orange],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { ticks: { callback: v => v + ' nations' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Carbon Price
    const ctx2 = document.getElementById('policyCarbonPrice').getContext('2d');
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['EU ETS', 'UK ETS', 'S. Korea', 'New Zealand', 'California', 'Canada', 'China', 'Mexico'],
            datasets: [{
                label: 'Carbon Price ($/t CO₂)',
                data: [68, 52, 18, 48, 35, 50, 11, 5],
                backgroundColor: [COLORS.blue, COLORS.purple, COLORS.amber, COLORS.teal, COLORS.green, COLORS.rose, COLORS.red, COLORS.orange].map(c => alpha(c, 0.7)),
                borderColor: [COLORS.blue, COLORS.purple, COLORS.amber, COLORS.teal, COLORS.green, COLORS.rose, COLORS.red, COLORS.orange],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { ticks: { callback: v => '$' + v } },
                x: { grid: { display: false }, ticks: { font: { size: 10 } } }
            }
        }
    });

    // SDG Progress
    const ctx3 = document.getElementById('policySDG').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['SDG 6: Water', 'SDG 7: Energy', 'SDG 11: Cities', 'SDG 12: Consumption', 'SDG 13: Climate', 'SDG 14: Oceans', 'SDG 15: Land'],
            datasets: [{
                label: 'Progress (%)',
                data: [48, 62, 35, 28, 22, 30, 34],
                backgroundColor: function(ctx) {
                    const v = ctx.parsed?.y || 0;
                    return v > 50 ? alpha(COLORS.green, 0.7) : v > 35 ? alpha(COLORS.amber, 0.7) : alpha(COLORS.red, 0.7);
                },
                borderColor: function(ctx) {
                    const v = ctx.parsed?.y || 0;
                    return v > 50 ? COLORS.green : v > 35 ? COLORS.amber : COLORS.red;
                },
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { max: 100, ticks: { callback: v => v + '%' } },
                y: { grid: { display: false }, ticks: { font: { size: 10 } } }
            }
        }
    });

    // Climate Finance
    const ctx4 = document.getElementById('policyFinance').getContext('2d');
    new Chart(ctx4, {
        type: 'bar',
        data: {
            labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [
                { label: 'Public Finance', data: [210, 230, 250, 280, 320, 365, 410, 460], backgroundColor: alpha(COLORS.blue, 0.7), borderColor: COLORS.blue, borderWidth: 1 },
                { label: 'Private Finance', data: [240, 260, 290, 340, 420, 510, 600, 690], backgroundColor: alpha(COLORS.green, 0.7), borderColor: COLORS.green, borderWidth: 1 },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: {
                y: { stacked: true, ticks: { callback: v => '$' + v + 'B' } },
                x: { stacked: true, grid: { display: false } }
            }
        }
    });
}
