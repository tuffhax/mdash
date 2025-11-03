// Crew data
const crew = [
    {
        name: "Dheeraj Chennaboina",
        role: "Commander",
        bio: "Experienced leader with 10 years in space operations.",
        alerts: ["Hydration reminder", "Mission briefing"],
        privileges: ["read", "write", "admin"]
    },
    {
        name: "Tarushv Kosgi",
        role: "Engineer",
        bio: "Specialist in habitat systems and maintenance.",
        alerts: ["System check", "Power optimization"],
        privileges: ["read", "write", "research"]
    },
    {
        name: "Abhinav Boora",
        role: "Scientist",
        bio: "Researcher focused on Martian geology and life support.",
        alerts: ["Data collection", "Experiment status"],
        privileges: ["read", "research"]
    },
    {
        name: "Lalith Dasa",
        role: "Medic",
        bio: "Medical officer ensuring crew health.",
        alerts: ["Health scan", "Sleep cycle alert"],
        privileges: ["read", "medical"]
    },
    {
        name: "Crew Member 5",
        role: "Technician",
        bio: "Handles technical repairs and equipment.",
        alerts: ["Maintenance schedule", "Inventory check"],
        privileges: ["read", "write"]
    },
    {
        name: "Crew Member 6",
        role: "Pilot",
        bio: "Navigates and operates spacecraft systems.",
        alerts: ["Navigation update", "Fuel status"],
        privileges: ["read", "write"]
    }
];

// Simulation variables
let t = 0;
const dataPoints = 50;
let oxygenData = [];
let temperatureData = [];
let foodData = [];
let powerData = [];
let sleepData = [];
let wellnessData = [];

// Current user for terminal
let currentUser = null;

// Random normal function for noise
function randomNormal(mean, std) {
    let u = 0, v = 0;
    while(u === 0) u = Math.random();
    while(v === 0) v = Math.random();
    let num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return num * std + mean;
}

// Generate simulated data
function generateData() {
    const oxygen = Math.max(18, Math.min(22, 20 + 2 * Math.sin(t * 0.5) + randomNormal(0, 0.3)));
    const temperature = Math.max(-10, Math.min(25, 10 + 5 * Math.sin(t * 0.3) + randomNormal(0, 1)));
    const food = Math.max(0, Math.min(100, 50 + 20 * Math.sin(t * 0.2) + randomNormal(0, 5)));
    const power = Math.max(0, Math.min(100, 60 + 15 * Math.sin(t * 0.4) + randomNormal(0, 3)));
    const sleep = Math.max(6, Math.min(9, 7.5 + 1 * Math.sin(t * 0.6) + randomNormal(0, 0.2)));
    const wellness = Math.max(1, Math.min(10, 6 + 2 * Math.sin(t * 0.7) + randomNormal(0, 0.5)));

    oxygenData.push(oxygen);
    temperatureData.push(temperature);
    foodData.push(food);
    powerData.push(power);
    sleepData.push(sleep);
    wellnessData.push(wellness);

    if (oxygenData.length > dataPoints) {
        oxygenData.shift();
        temperatureData.shift();
        foodData.shift();
        powerData.shift();
        sleepData.shift();
        wellnessData.shift();
    }

    return { oxygen, temperature, food, power, sleep, wellness };
}

// Chart instances
let oxygenChart, temperatureChart, foodChart, powerChart, sleepChart, wellnessChart;

// Initialize charts
function initCharts() {
    const ctxOxygen = document.getElementById('oxygenChart').getContext('2d');
    oxygenChart = new Chart(ctxOxygen, {
        type: 'line',
        data: {
            labels: Array.from({length: dataPoints}, (_, i) => i),
            datasets: [{
                label: 'Oxygen (%)',
                data: oxygenData,
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: false, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { display: false }
            },
            plugins: { legend: { labels: { color: '#e0e0e0' } } }
        }
    });

    const ctxTemp = document.getElementById('temperatureChart').getContext('2d');
    temperatureChart = new Chart(ctxTemp, {
        type: 'line',
        data: {
            labels: Array.from({length: dataPoints}, (_, i) => i),
            datasets: [{
                label: 'Temperature (°C)',
                data: temperatureData,
                borderColor: '#4ecdc4',
                backgroundColor: 'rgba(78, 205, 196, 0.1)',
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: false, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { display: false }
            },
            plugins: { legend: { labels: { color: '#e0e0e0' } } }
        }
    });

    const ctxFood = document.getElementById('foodChart').getContext('2d');
    foodChart = new Chart(ctxFood, {
        type: 'bar',
        data: {
            labels: ['Food Inventory'],
            datasets: [{
                label: 'Food (%)',
                data: [foodData[foodData.length - 1] || 0],
                backgroundColor: foodData[foodData.length - 1] < 20 ? '#ff6b6b' : '#4ecdc4'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { ticks: { color: '#e0e0e0' } }
            },
            plugins: { legend: { labels: { color: '#e0e0e0' } } }
        }
    });

    const ctxPower = document.getElementById('powerChart').getContext('2d');
    powerChart = new Chart(ctxPower, {
        type: 'doughnut',
        data: {
            labels: ['Used', 'Available'],
            datasets: [{
                data: [powerData[powerData.length - 1] || 0, 100 - (powerData[powerData.length - 1] || 0)],
                backgroundColor: ['#ff6b6b', '#4ecdc4']
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { labels: { color: '#e0e0e0' } } }
        }
    });

    const ctxSleep = document.getElementById('sleepChart').getContext('2d');
    sleepChart = new Chart(ctxSleep, {
        type: 'line',
        data: {
            labels: Array.from({length: dataPoints}, (_, i) => i),
            datasets: [{
                label: 'Sleep (hours)',
                data: sleepData,
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: false, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { display: false }
            },
            plugins: { legend: { labels: { color: '#e0e0e0' } } }
        }
    });

    const ctxWellness = document.getElementById('wellnessChart').getContext('2d');
    wellnessChart = new Chart(ctxWellness, {
        type: 'radar',
        data: {
            labels: ['Stress', 'Mood', 'Energy'],
            datasets: [{
                label: 'Wellness',
                data: [wellnessData[wellnessData.length - 1] || 6, (wellnessData[wellnessData.length - 1] || 6) + randomNormal(0, 1), (wellnessData[wellnessData.length - 1] || 6) - randomNormal(0, 0.5)],
                borderColor: '#4ecdc4',
                backgroundColor: 'rgba(78, 205, 196, 0.1)'
            }]
        },
        options: {
            responsive: true,
            scales: {
                r: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#e0e0e0' } }
            },
            plugins: { legend: { labels: { color: '#e0e0e0' } } }
        }
    });
}

// Update charts and data
function updateData() {
    const data = generateData();
    t += 0.1;

    oxygenChart.data.datasets[0].data = oxygenData;
    oxygenChart.update();

    temperatureChart.data.datasets[0].data = temperatureData;
    temperatureChart.update();

    foodChart.data.datasets[0].data = [data.food];
    foodChart.data.datasets[0].backgroundColor = data.food < 20 ? '#ff6b6b' : '#4ecdc4';
    foodChart.update();

    powerChart.data.datasets[0].data = [data.power, 100 - data.power];
    powerChart.update();

    sleepChart.data.datasets[0].data = sleepData;
    sleepChart.update();

    wellnessChart.data.datasets[0].data = [data.wellness + randomNormal(0, 1), data.wellness + randomNormal(0, 0.5), data.wellness - randomNormal(0, 0.5)];
    wellnessChart.update();

    updateAlerts(data);
    updateBayOccupancy();
}

// Alerts
function updateAlerts(data) {
    const alertList = document.getElementById('alertList');
    alertList.innerHTML = '';

    if (data.oxygen < 19) {
        const li = document.createElement('li');
        li.textContent = `Oxygen low: ${data.oxygen.toFixed(1)}%`;
        alertList.appendChild(li);
    }
    if (data.temperature > 25 || data.temperature < 0) {
        const li = document.createElement('li');
        li.textContent = `Temperature anomaly: ${data.temperature.toFixed(1)}°C`;
        alertList.appendChild(li);
    }
    if (data.food < 20) {
        const li = document.createElement('li');
        li.textContent = `Food low: ${data.food.toFixed(1)}%`;
        alertList.appendChild(li);
    }
    if (data.power > 90) {
        const li = document.createElement('li');
        li.textContent = `Power high: ${data.power.toFixed(1)}%`;
        alertList.appendChild(li);
    }
    if (data.sleep < 6) {
        const li = document.createElement('li');
        li.textContent = `Sleep low: ${data.sleep.toFixed(1)}h`;
        alertList.appendChild(li);
    }
    if (data.wellness < 5) {
        const li = document.createElement('li');
        li.textContent = `Wellness low: ${data.wellness.toFixed(1)}`;
        alertList.appendChild(li);
    }

    // Add personal alerts for current user
    if (currentUser) {
        currentUser.alerts.forEach(alert => {
            const li = document.createElement('li');
            li.textContent = `${currentUser.name}: ${alert}`;
            alertList.appendChild(li);
        });
    }
}

// Bay occupancy
function updateBayOccupancy() {
    const bays = document.querySelectorAll('.bay');
    bays.forEach((bay, index) => {
        const occupied = Math.random() > 0.5;
        bay.className = 'bay ' + (occupied ? 'occupied' : 'vacant');
        bay.title = occupied ? crew[index].name : 'Vacant';
    });
}

// Render crew
function renderCrew() {
    const crewList = document.getElementById('crewList');
    crewList.innerHTML = '';
    crew.forEach(member => {
        const div = document.createElement('div');
        div.className = 'crew-member';
        div.innerHTML = `
            <h3>${member.name}</h3>
            <p><strong>Role:</strong> ${member.role}</p>
            <p>${member.bio}</p>
            <p><strong>Alerts:</strong> ${member.alerts.join(', ')}</p>
            <p><strong>Privileges:</strong> ${member.privileges.join(', ')}</p>
        `;
        crewList.appendChild(div);
    });
}

// Terminal
const terminalOutput = document.getElementById('terminalOutput');
const terminalInput = document.getElementById('terminalInput');

function addToTerminal(text) {
    terminalOutput.innerHTML += `<div>${text}</div>`;
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const command = terminalInput.value.trim();
        terminalInput.value = '';
        processCommand(command);
    }
});

function processCommand(cmd) {
    const parts = cmd.split(' ');
    const command = parts[0].toLowerCase();

    if (command === 'login') {
        const username = parts.slice(1).join(' ').toLowerCase();
        const user = crew.find(c => c.name.toLowerCase().includes(username));
        if (user) {
            currentUser = user;
            addToTerminal(`Logged in as ${user.name}`);
        } else {
            addToTerminal('User not found');
        }
    } else if (command === 'whoami') {
        addToTerminal(currentUser ? `Current user: ${currentUser.name}` : 'Not logged in');
    } else if (['oxygen', 'temperature', 'food', 'power', 'sleep', 'wellness'].includes(command)) {
        if (!currentUser || !currentUser.privileges.includes('read')) {
            addToTerminal('Access denied');
            return;
        }
        const data = generateData();
        addToTerminal(`${command}: ${data[command].toFixed(1)}`);
    } else if (command === 'set') {
        if (!currentUser || !currentUser.privileges.includes('write')) {
            addToTerminal('Access denied');
            return;
        }
        const param = parts[1];
        const value = parseFloat(parts[2]);
        // Simulate setting (in real, would adjust simulation)
        addToTerminal(`Set ${param} to ${value}`);
    } else if (command === 'analytics') {
        if (!currentUser || !currentUser.privileges.includes('research')) {
            addToTerminal('Access denied');
            return;
        }
        addToTerminal('Analytics: Systems nominal');
    } else if (command === 'logout') {
        currentUser = null;
        addToTerminal('Logged out');
    } else if (command === 'alerts') {
        const alerts = document.querySelectorAll('#alertList li');
        alerts.forEach(alert => addToTerminal(alert.textContent));
    } else if (command === 'users') {
        crew.forEach(user => addToTerminal(`${user.name} - ${user.role} (${user.privileges.join(', ')})`));
    } else {
        addToTerminal('Unknown command');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    renderCrew();
    setInterval(updateData, 1000); // Update every second
});