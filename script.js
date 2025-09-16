// KMRL Smart Metro AI-OS JavaScript Application

// Application data (from provided JSON)
const appData = {
  "trainsets": [
    {
      "id": "T001", "status": "revenue", "mileage": 12450, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-20", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 96
    },
    {
      "id": "T002", "status": "standby", "mileage": 8760, "fitness": "valid", "jobCard": "open", "branding": "medium", "nextMaintenance": "2025-09-25", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": false}, "confidenceScore": 73
    },
    {
      "id": "T003", "status": "maintenance", "mileage": 15230, "fitness": "expired", "jobCard": "open", "branding": "low", "nextMaintenance": "2025-09-16", "fitnessDetails": {"rolling": false, "signalling": true, "telecom": true}, "confidenceScore": 15
    },
    {
      "id": "T004", "status": "revenue", "mileage": 9890, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-30", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 94
    },
    {
      "id": "T005", "status": "revenue", "mileage": 11200, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-09-28", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 91
    },
    {
      "id": "T006", "status": "ibl", "mileage": 13450, "fitness": "pending", "jobCard": "open", "branding": "low", "nextMaintenance": "2025-09-17", "fitnessDetails": {"rolling": true, "signalling": false, "telecom": true}, "confidenceScore": 42
    },
    {
      "id": "T007", "status": "revenue", "mileage": 10100, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-10-02", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 95
    },
    {
      "id": "T008", "status": "standby", "mileage": 7890, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-10-05", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 87
    },
    {
      "id": "T009", "status": "revenue", "mileage": 12800, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-24", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 93
    },
    {
      "id": "T010", "status": "revenue", "mileage": 9550, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-09-29", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 89
    },
    {
      "id": "T011", "status": "maintenance", "mileage": 16100, "fitness": "expired", "jobCard": "open", "branding": "low", "nextMaintenance": "2025-09-15", "fitnessDetails": {"rolling": false, "signalling": false, "telecom": true}, "confidenceScore": 12
    },
    {
      "id": "T012", "status": "revenue", "mileage": 11800, "fitness": "expiring", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-26", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": false}, "confidenceScore": 78
    },
    {
      "id": "T013", "status": "revenue", "mileage": 10450, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-10-01", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 92
    },
    {
      "id": "T014", "status": "standby", "mileage": 8200, "fitness": "valid", "jobCard": "open", "branding": "low", "nextMaintenance": "2025-10-08", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 85
    },
    {
      "id": "T015", "status": "revenue", "mileage": 11200, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-27", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 96
    },
    {
      "id": "T016", "status": "revenue", "mileage": 9900, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-09-30", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 90
    },
    {
      "id": "T017", "status": "revenue", "mileage": 12100, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-25", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 94
    },
    {
      "id": "T018", "status": "standby", "mileage": 7650, "fitness": "valid", "jobCard": "closed", "branding": "low", "nextMaintenance": "2025-10-10", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 82
    },
    {
      "id": "T019", "status": "revenue", "mileage": 10800, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-09-28", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 91
    },
    {
      "id": "T020", "status": "revenue", "mileage": 11500, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-24", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 95
    },
    {
      "id": "T021", "status": "revenue", "mileage": 9200, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-10-03", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 88
    },
    {
      "id": "T022", "status": "revenue", "mileage": 12600, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-22", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 93
    },
    {
      "id": "T023", "status": "revenue", "mileage": 10350, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-09-29", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 89
    },
    {
      "id": "T024", "status": "revenue", "mileage": 11900, "fitness": "valid", "jobCard": "closed", "branding": "high", "nextMaintenance": "2025-09-26", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 92
    },
    {
      "id": "T025", "status": "revenue", "mileage": 9750, "fitness": "valid", "jobCard": "closed", "branding": "medium", "nextMaintenance": "2025-10-04", "fitnessDetails": {"rolling": true, "signalling": true, "telecom": true}, "confidenceScore": 87
    }
  ],
  "metrics": {
    "fleetAvailability": 88,
    "punctuality": 99.2,
    "costEfficiency": 94,
    "energyOptimization": 87,
    "activeAlerts": 3
  },
  "alerts": [
    {"id": 1, "type": "warning", "message": "T012: Telecom clearance expires in 2 hours", "timestamp": "18:45", "trainset": "T012"},
    {"id": 2, "type": "info", "message": "Optimal cleaning slot available for T007", "timestamp": "18:42", "trainset": "T007"},
    {"id": 3, "type": "critical", "message": "T003: Rolling stock fitness certificate expired", "timestamp": "18:38", "trainset": "T003"}
  ],
  "facilities": {
    "cleaningBays": {"occupied": 3, "total": 5},
    "manpower": {"available": 12, "total": 15},
    "averageCleaningTime": 45
  },
  "historicalData": {
    "punctualityTrend": [99.1, 99.3, 99.2, 99.5, 99.1, 99.4, 99.2, 99.3, 99.5, 99.2],
    "costSavings": [15000, 18000, 22000, 19000, 25000, 21000, 17000, 23000, 20000, 24000],
    "energyReduction": [8, 12, 15, 10, 18, 14, 11, 16, 13, 17]
  },
  "scenarios": [
    {"id": "normal", "name": "Normal Operations", "description": "Standard nightly optimization"},
    {"id": "crisis", "name": "Crisis Mode", "description": "Multiple conflicts requiring resolution"},
    {"id": "maintenance", "name": "Maintenance Peak", "description": "Heavy maintenance period"},
    {"id": "expansion", "name": "Fleet Expansion", "description": "40-trainset simulation"},
    {"id": "compliance", "name": "Compliance Crisis", "description": "Branding contract conflicts"}
  ]
};

// Global variables
let currentTime = new Date();
let charts = {};
let optimizationResults = null;
let currentScenario = 'normal';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    updateRealTimeClock();
    setInterval(updateRealTimeClock, 1000);
    setInterval(updateSystemData, 30000); // Update data every 30 seconds
});

function initializeApp() {
    setupTabNavigation();
    generateFleetGrid();
    generateAlerts();
    setupPlanningTab();
    setupSimulationTab();
    setupModals();
    // Don't initialize charts immediately - wait for tab activation
}

// Real-time clock functionality
function updateRealTimeClock() {
    currentTime = new Date();
    
    const timeOptions = {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    
    const dateOptions = {
        timeZone: 'Asia/Kolkata',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    
    const timeString = currentTime.toLocaleTimeString('en-IN', timeOptions) + ' IST';
    const dateString = currentTime.toLocaleDateString('en-IN', dateOptions);
    
    document.getElementById('currentTime').textContent = timeString;
    document.getElementById('currentDate').textContent = dateString;
    
    // Update countdown timer
    updateCountdownTimer();
}

function updateCountdownTimer() {
    const deadline = new Date(currentTime);
    deadline.setHours(23, 0, 0, 0);
    
    const timeRemaining = deadline - currentTime;
    
    if (timeRemaining > 0) {
        const hours = Math.floor(timeRemaining / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        
        const timeRemainingElement = document.getElementById('timeRemaining');
        if (timeRemainingElement) {
            timeRemainingElement.textContent = `Time remaining: ${hours}h ${minutes}m`;
        }
    }
}

// Tab navigation - FIXED VERSION
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    console.log('Setting up tab navigation - found', tabButtons.length, 'buttons and', tabContents.length, 'content areas');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetTab = button.getAttribute('data-tab');
            console.log('Tab clicked:', targetTab);
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
                console.log('Activated tab content:', targetTab);
                
                // Initialize charts when analytics tab is opened
                if (targetTab === 'analytics') {
                    setTimeout(initializeAnalyticsCharts, 100);
                }
            } else {
                console.error('Target tab content not found:', targetTab);
            }
        });
    });
}

// Generate fleet grid
function generateFleetGrid() {
    const fleetGrid = document.getElementById('fleetGrid');
    if (!fleetGrid) return;
    
    fleetGrid.innerHTML = '';
    
    appData.trainsets.forEach(trainset => {
        const card = createTrainsetCard(trainset);
        fleetGrid.appendChild(card);
    });
}

function createTrainsetCard(trainset) {
    const card = document.createElement('div');
    card.className = 'trainset-card';
    card.setAttribute('data-trainset', trainset.id);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Trainset ${trainset.id} details`);
    
    const fitnessStatus = trainset.fitness === 'valid' ? 'Valid' : 
                         trainset.fitness === 'expired' ? 'Expired' : 
                         trainset.fitness === 'pending' ? 'Pending' : 'Expiring';
    
    card.innerHTML = `
        <div class="trainset-id">${trainset.id}</div>
        <div class="trainset-status ${trainset.status}">${trainset.status.toUpperCase()}</div>
        <div class="trainset-details">
            <div><strong>Mileage:</strong> ${trainset.mileage.toLocaleString()} KM</div>
            <div><strong>Fitness:</strong> ${fitnessStatus}</div>
            <div><strong>Job Card:</strong> ${trainset.jobCard.toUpperCase()}</div>
            <div><strong>Priority:</strong> <span class="branding-priority ${trainset.branding}">${trainset.branding.toUpperCase()}</span></div>
            <div><strong>Next Maintenance:</strong> ${formatDate(trainset.nextMaintenance)}</div>
        </div>
    `;
    
    // Add click event for modal
    card.addEventListener('click', () => openTrainsetModal(trainset));
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openTrainsetModal(trainset);
        }
    });
    
    return card;
}

// Generate alerts
function generateAlerts() {
    const alertsContainer = document.getElementById('alertsContainer');
    if (!alertsContainer) return;
    
    alertsContainer.innerHTML = '';
    
    appData.alerts.forEach(alert => {
        const alertElement = createAlertElement(alert);
        alertsContainer.appendChild(alertElement);
    });
    
    // Update alert counter
    const alertCountElement = document.getElementById('alertCount');
    if (alertCountElement) {
        alertCountElement.textContent = appData.alerts.length;
    }
}

function createAlertElement(alert) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert-item ${alert.type}`;
    
    const iconClass = alert.type === 'critical' ? 'fas fa-exclamation-triangle' :
                      alert.type === 'warning' ? 'fas fa-exclamation-circle' :
                      'fas fa-info-circle';
    
    alertDiv.innerHTML = `
        <div class="alert-icon ${alert.type}">
            <i class="${iconClass}"></i>
        </div>
        <div class="alert-content">
            <div class="alert-message">${alert.message}</div>
            <div class="alert-timestamp">${alert.timestamp}</div>
        </div>
    `;
    
    return alertDiv;
}

// Planning tab functionality
function setupPlanningTab() {
    const generateButton = document.getElementById('generatePlan');
    if (generateButton) {
        generateButton.addEventListener('click', generateOptimizationPlan);
    }
}

function generateOptimizationPlan() {
    const generateButton = document.getElementById('generatePlan');
    const processingIndicator = document.getElementById('processingIndicator');
    const resultsDisplay = document.getElementById('resultsDisplay');
    const explainableAI = document.getElementById('explainableAI');
    
    // Show processing animation
    generateButton.classList.add('hidden');
    processingIndicator.classList.remove('hidden');
    
    // Simulate AI processing delay
    setTimeout(() => {
        processingIndicator.classList.add('hidden');
        generateButton.classList.remove('hidden');
        
        // Generate optimization results
        optimizationResults = generateOptimizationResults();
        
        // Display results
        displayOptimizationResults(optimizationResults);
        resultsDisplay.classList.remove('hidden');
        explainableAI.classList.remove('hidden');
    }, 3000);
}

function generateOptimizationResults() {
    const revenue = appData.trainsets.filter(t => 
        t.fitness === 'valid' && 
        t.jobCard === 'closed' && 
        t.confidenceScore > 80
    );
    
    const standby = appData.trainsets.filter(t => 
        t.status === 'standby' || 
        (t.fitness === 'valid' && t.jobCard === 'open')
    );
    
    const maintenance = appData.trainsets.filter(t => 
        t.fitness === 'expired' || 
        t.status === 'maintenance' || 
        t.status === 'ibl'
    );
    
    return { revenue, standby, maintenance };
}

function displayOptimizationResults(results) {
    const revenueList = document.getElementById('revenueList');
    const standbyList = document.getElementById('standbyList');
    const maintenanceList = document.getElementById('maintenanceList');
    const reasoningList = document.getElementById('reasoningList');
    
    if (!revenueList || !standbyList || !maintenanceList || !reasoningList) return;
    
    // Clear existing content
    revenueList.innerHTML = '';
    standbyList.innerHTML = '';
    maintenanceList.innerHTML = '';
    reasoningList.innerHTML = '';
    
    // Populate lists
    results.revenue.forEach(trainset => {
        const tag = createTrainsetTag(trainset.id);
        revenueList.appendChild(tag);
    });
    
    results.standby.forEach(trainset => {
        const tag = createTrainsetTag(trainset.id);
        standbyList.appendChild(tag);
    });
    
    results.maintenance.forEach(trainset => {
        const tag = createTrainsetTag(trainset.id);
        maintenanceList.appendChild(tag);
    });
    
    // Generate reasoning
    [...results.revenue.slice(0, 5), ...results.standby.slice(0, 2), ...results.maintenance.slice(0, 2)].forEach(trainset => {
        const reasoning = createReasoningItem(trainset);
        reasoningList.appendChild(reasoning);
    });
}

function createTrainsetTag(id) {
    const tag = document.createElement('span');
    tag.className = 'trainset-tag';
    tag.textContent = id;
    return tag;
}

function createReasoningItem(trainset) {
    const item = document.createElement('div');
    item.className = 'reasoning-item';
    
    const confidenceClass = trainset.confidenceScore >= 90 ? 'high' :
                           trainset.confidenceScore >= 70 ? 'medium' : 'low';
    
    const reasoning = generateReasoning(trainset);
    
    item.innerHTML = `
        <div class="reasoning-header">
            <strong>${trainset.id}</strong>
            <div class="confidence-score">
                <span>${trainset.confidenceScore}%</span>
                <div class="confidence-bar">
                    <div class="confidence-fill ${confidenceClass}" style="width: ${trainset.confidenceScore}%"></div>
                </div>
            </div>
        </div>
        <div class="reasoning-text">${reasoning}</div>
    `;
    
    return item;
}

function generateReasoning(trainset) {
    const reasons = [];
    
    if (trainset.fitness === 'valid') reasons.push('Valid fitness certificates');
    if (trainset.jobCard === 'closed') reasons.push('No pending maintenance');
    if (trainset.branding === 'high') reasons.push('High priority branding contract');
    if (trainset.mileage < 12000) reasons.push('Optimal mileage distribution');
    if (trainset.confidenceScore > 90) reasons.push('High system confidence');
    
    const assignment = trainset.confidenceScore > 80 ? 'Revenue Service' : 
                      trainset.status === 'standby' ? 'Standby' : 'Maintenance';
    
    return `${trainset.id} assigned to ${assignment}: ${reasons.join(', ')}.`;
}

// Simulation tab functionality
function setupSimulationTab() {
    const scenarioButtons = document.getElementById('scenarioButtons');
    if (!scenarioButtons) return;
    
    appData.scenarios.forEach(scenario => {
        const button = document.createElement('button');
        button.className = `scenario-btn ${scenario.id === 'normal' ? 'active' : ''}`;
        button.setAttribute('data-scenario', scenario.id);
        button.innerHTML = `
            <strong>${scenario.name}</strong>
            <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 4px;">
                ${scenario.description}
            </div>
        `;
        
        button.addEventListener('click', () => loadScenario(scenario.id, button));
        scenarioButtons.appendChild(button);
    });
    
    // Setup sliders and controls
    const maintenanceSlider = document.getElementById('maintenanceSlider');
    const brandingOverride = document.getElementById('brandingOverride');
    
    if (maintenanceSlider) {
        maintenanceSlider.addEventListener('input', updateSimulation);
    }
    
    if (brandingOverride) {
        brandingOverride.addEventListener('change', updateSimulation);
    }
    
    // Initialize simulation display
    updateSimulation();
}

function loadScenario(scenarioId, button) {
    // Update active scenario button
    document.querySelectorAll('.scenario-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    currentScenario = scenarioId;
    updateSimulation();
}

function updateSimulation() {
    // Simulate different impacts based on scenario and controls
    const costImpact = document.getElementById('costImpact');
    const punctualityImpact = document.getElementById('punctualityImpact');
    const energyImpact = document.getElementById('energyImpact');
    
    if (!costImpact || !punctualityImpact || !energyImpact) return;
    
    let costChange = 0;
    let punctualityChange = 0;
    let energyChange = 0;
    
    // Apply scenario-based changes
    switch (currentScenario) {
        case 'crisis':
            costChange = -25000;
            punctualityChange = -0.8;
            energyChange = 5;
            break;
        case 'maintenance':
            costChange = -15000;
            punctualityChange = -0.3;
            energyChange = 2;
            break;
        case 'expansion':
            costChange = 35000;
            punctualityChange = 0.5;
            energyChange = -8;
            break;
        case 'compliance':
            costChange = -30000;
            punctualityChange = -0.5;
            energyChange = 3;
            break;
    }
    
    // Apply control adjustments
    const maintenanceSlider = document.getElementById('maintenanceSlider');
    const brandingOverride = document.getElementById('brandingOverride');
    
    if (maintenanceSlider) {
        const maintenanceAdjustment = parseInt(maintenanceSlider.value) || 0;
        costChange += maintenanceAdjustment * 5000;
        punctualityChange += maintenanceAdjustment * 0.1;
    }
    
    if (brandingOverride && brandingOverride.value !== 'none') {
        costChange += brandingOverride.value === 'high' ? 10000 : -5000;
    }
    
    // Update display
    costImpact.textContent = `₹${costChange.toLocaleString()}`;
    punctualityImpact.textContent = `${punctualityChange > 0 ? '+' : ''}${punctualityChange.toFixed(1)}%`;
    energyImpact.textContent = `${energyChange > 0 ? '+' : ''}${energyChange}%`;
    
    // Color code the values
    costImpact.className = `impact-value ${costChange >= 0 ? 'text-success' : 'text-error'}`;
    punctualityImpact.className = `impact-value ${punctualityChange >= 0 ? 'text-success' : 'text-error'}`;
    energyImpact.className = `impact-value ${energyChange <= 0 ? 'text-success' : 'text-error'}`;
}

// Analytics charts
function initializeAnalyticsCharts() {
    // Destroy existing charts
    Object.values(charts).forEach(chart => {
        if (chart && typeof chart.destroy === 'function') {
            chart.destroy();
        }
    });
    charts = {};
    
    const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
    
    // Punctuality trend chart
    const punctualityCtx = document.getElementById('punctualityChart');
    if (punctualityCtx) {
        charts.punctuality = new Chart(punctualityCtx, {
            type: 'line',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9', 'Day 10'],
                datasets: [{
                    label: 'Punctuality %',
                    data: appData.historicalData.punctualityTrend,
                    borderColor: colors[0],
                    backgroundColor: colors[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 98.5,
                        max: 100
                    }
                }
            }
        });
    }
    
    // Cost savings chart
    const costSavingsCtx = document.getElementById('costSavingsChart');
    if (costSavingsCtx) {
        charts.costSavings = new Chart(costSavingsCtx, {
            type: 'bar',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9', 'Day 10'],
                datasets: [{
                    label: 'Savings (₹)',
                    data: appData.historicalData.costSavings,
                    backgroundColor: colors[1],
                    borderColor: colors[1],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
    
    // Energy reduction chart
    const energyCtx = document.getElementById('energyChart');
    if (energyCtx) {
        charts.energy = new Chart(energyCtx, {
            type: 'line',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9', 'Day 10'],
                datasets: [{
                    label: 'Energy Reduction %',
                    data: appData.historicalData.energyReduction,
                    borderColor: colors[2],
                    backgroundColor: colors[2] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
    
    // Fleet distribution chart
    const fleetCtx = document.getElementById('fleetDistributionChart');
    if (fleetCtx) {
        const statusCounts = {
            revenue: appData.trainsets.filter(t => t.status === 'revenue').length,
            standby: appData.trainsets.filter(t => t.status === 'standby').length,
            maintenance: appData.trainsets.filter(t => t.status === 'maintenance').length,
            ibl: appData.trainsets.filter(t => t.status === 'ibl').length
        };
        
        charts.fleetDistribution = new Chart(fleetCtx, {
            type: 'doughnut',
            data: {
                labels: ['Revenue Service', 'Standby', 'Maintenance', 'IBL'],
                datasets: [{
                    data: [statusCounts.revenue, statusCounts.standby, statusCounts.maintenance, statusCounts.ibl],
                    backgroundColor: [colors[0], colors[1], colors[2], colors[3]]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}

// Modal functionality
function setupModals() {
    const modal = document.getElementById('trainsetModal');
    const closeButton = document.getElementById('modalClose');
    
    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

function openTrainsetModal(trainset) {
    const modal = document.getElementById('trainsetModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalTitle || !modalBody) return;
    
    modalTitle.textContent = `${trainset.id} - Detailed Information`;
    
    const fitnessDetails = Object.entries(trainset.fitnessDetails)
        .map(([key, value]) => `<li><strong>${key}:</strong> ${value ? '✓ Valid' : '✗ Invalid'}</li>`)
        .join('');
    
    modalBody.innerHTML = `
        <div class="modal-grid" style="display: grid; gap: 16px;">
            <div class="modal-section">
                <h4>Current Status</h4>
                <p><strong>Status:</strong> <span class="trainset-status ${trainset.status}">${trainset.status.toUpperCase()}</span></p>
                <p><strong>Mileage:</strong> ${trainset.mileage.toLocaleString()} KM</p>
                <p><strong>Fitness Status:</strong> ${trainset.fitness.toUpperCase()}</p>
                <p><strong>Job Card:</strong> ${trainset.jobCard.toUpperCase()}</p>
                <p><strong>Branding Priority:</strong> <span class="branding-priority ${trainset.branding}">${trainset.branding.toUpperCase()}</span></p>
            </div>
            
            <div class="modal-section">
                <h4>Fitness Certificate Details</h4>
                <ul style="list-style: none; padding: 0;">
                    ${fitnessDetails}
                </ul>
            </div>
            
            <div class="modal-section">
                <h4>Maintenance Information</h4>
                <p><strong>Next Maintenance:</strong> ${formatDate(trainset.nextMaintenance)}</p>
                <p><strong>AI Confidence Score:</strong> ${trainset.confidenceScore}%</p>
                <div class="confidence-bar" style="margin-top: 8px;">
                    <div class="confidence-fill ${trainset.confidenceScore >= 90 ? 'high' : trainset.confidenceScore >= 70 ? 'medium' : 'low'}" 
                         style="width: ${trainset.confidenceScore}%; height: 8px; border-radius: 4px;"></div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('trainsetModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// System data updates
function updateSystemData() {
    // Simulate real-time data changes
    appData.trainsets.forEach(trainset => {
        // Randomly update mileage
        if (trainset.status === 'revenue' && Math.random() < 0.3) {
            trainset.mileage += Math.floor(Math.random() * 50) + 1;
        }
        
        // Occasionally change status
        if (Math.random() < 0.05) {
            const statuses = ['revenue', 'standby', 'maintenance', 'ibl'];
            trainset.status = statuses[Math.floor(Math.random() * statuses.length)];
        }
    });
    
    // Update alerts occasionally
    if (Math.random() < 0.2) {
        addNewAlert();
    }
    
    // Refresh displays
    generateFleetGrid();
    updateMetrics();
}

function addNewAlert() {
    const alertTypes = ['info', 'warning', 'critical'];
    const messages = [
        'Optimal energy usage detected',
        'Cleaning schedule optimization available',
        'Maintenance window approaching',
        'Branding contract renewal required'
    ];
    
    const newAlert = {
        id: Date.now(),
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
        timestamp: new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false }).slice(0, 5),
        trainset: appData.trainsets[Math.floor(Math.random() * appData.trainsets.length)].id
    };
    
    appData.alerts.unshift(newAlert);
    appData.alerts = appData.alerts.slice(0, 5); // Keep only 5 most recent
    appData.metrics.activeAlerts = appData.alerts.length;
    
    generateAlerts();
}

function updateMetrics() {
    const availableTrainsets = appData.trainsets.filter(t => t.status === 'revenue' || t.status === 'standby').length;
    appData.metrics.fleetAvailability = Math.round((availableTrainsets / appData.trainsets.length) * 100);
    
    // Update punctuality with small random variations
    appData.metrics.punctuality += (Math.random() - 0.5) * 0.1;
    appData.metrics.punctuality = Math.max(98.5, Math.min(100, appData.metrics.punctuality));
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e);
});

// Accessibility enhancements
document.addEventListener('keydown', (e) => {
    // Add keyboard navigation for trainset cards
    if (e.target.classList.contains('trainset-card')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.target.click();
        }
    }
});