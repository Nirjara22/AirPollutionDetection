
// Sample data for forecast
const forecastData = {
    "24": {
        "NO2": [
            { time: "10:00", city: "Mumbai", value: 32, aqi: 85, status: "Moderate" },
            { time: "14:00", city: "Mumbai", value: 28, aqi: 78, status: "Good" },
            { time: "18:00", city: "Mumbai", value: 35, aqi: 92, status: "Moderate" },
            { time: "22:00", city: "Mumbai", value: 40, aqi: 105, status: "Moderate" },
            { time: "10:00", city: "Pune", value: 28, aqi: 75, status: "Good" },
            { time: "14:00", city: "Pune", value: 32, aqi: 85, status: "Moderate" },
            { time: "18:00", city: "Pune", value: 36, aqi: 95, status: "Moderate" },
            { time: "22:00", city: "Pune", value: 30, aqi: 80, status: "Good" },
            { time: "10:00", city: "Nagpur", value: 25, aqi: 68, status: "Good" },
            { time: "14:00", city: "Nagpur", value: 30, aqi: 80, status: "Good" },
            { time: "18:00", city: "Nagpur", value: 28, aqi: 75, status: "Good" },
            { time: "22:00", city: "Nagpur", value: 26, aqi: 70, status: "Good" }
        ],
        "O3": [
            { time: "10:00", city: "Mumbai", value: 45, aqi: 88, status: "Moderate" },
            { time: "14:00", city: "Mumbai", value: 52, aqi: 98, status: "Moderate" },
            { time: "18:00", city: "Mumbai", value: 48, aqi: 92, status: "Moderate" },
            { time: "22:00", city: "Mumbai", value: 42, aqi: 82, status: "Good" },
            { time: "10:00", city: "Pune", value: 52, aqi: 98, status: "Moderate" },
            { time: "14:00", city: "Pune", value: 58, aqi: 108, status: "Moderate" },
            { time: "18:00", city: "Pune", value: 55, aqi: 103, status: "Moderate" },
            { time: "22:00", city: "Pune", value: 49, aqi: 94, status: "Moderate" },
            { time: "10:00", city: "Nagpur", value: 38, aqi: 75, status: "Good" },
            { time: "14:00", city: "Nagpur", value: 44, aqi: 86, status: "Moderate" },
            { time: "18:00", city: "Nagpur", value: 41, aqi: 81, status: "Good" },
            { time: "22:00", city: "Nagpur", value: 36, aqi: 72, status: "Good" }
        ]
    },
    "48": {
        "NO2": [
            { time: "Day 1 - 10:00", city: "Mumbai", value: 32, aqi: 85, status: "Moderate" },
            { time: "Day 1 - 18:00", city: "Mumbai", value: 35, aqi: 92, status: "Moderate" },
            { time: "Day 2 - 10:00", city: "Mumbai", value: 38, aqi: 98, status: "Moderate" },
            { time: "Day 2 - 18:00", city: "Mumbai", value: 42, aqi: 108, status: "Unhealthy for Sensitive" },
            { time: "Day 1 - 10:00", city: "Pune", value: 28, aqi: 75, status: "Good" },
            { time: "Day 1 - 18:00", city: "Pune", value: 36, aqi: 95, status: "Moderate" },
            { time: "Day 2 - 10:00", city: "Pune", value: 34, aqi: 88, status: "Moderate" },
            { time: "Day 2 - 18:00", city: "Pune", value: 31, aqi: 82, status: "Good" },
            { time: "Day 1 - 10:00", city: "Nagpur", value: 25, aqi: 68, status: "Good" },
            { time: "Day 1 - 18:00", city: "Nagpur", value: 28, aqi: 75, status: "Good" },
            { time: "Day 2 - 10:00", city: "Nagpur", value: 30, aqi: 80, status: "Good" },
            { time: "Day 2 - 18:00", city: "Nagpur", value: 27, aqi: 72, status: "Good" }
        ],
        "O3": [
            { time: "Day 1 - 10:00", city: "Mumbai", value: 45, aqi: 88, status: "Moderate" },
            { time: "Day 1 - 18:00", city: "Mumbai", value: 48, aqi: 92, status: "Moderate" },
            { time: "Day 2 - 10:00", city: "Mumbai", value: 55, aqi: 103, status: "Moderate" },
            { time: "Day 2 - 18:00", city: "Mumbai", value: 62, aqi: 115, status: "Unhealthy for Sensitive" },
            { time: "Day 1 - 10:00", city: "Pune", value: 52, aqi: 98, status: "Moderate" },
            { time: "Day 1 - 18:00", city: "Pune", value: 55, aqi: 103, status: "Moderate" },
            { time: "Day 2 - 10:00", city: "Pune", value: 58, aqi: 108, status: "Moderate" },
            { time: "Day 2 - 18:00", city: "Pune", value: 53, aqi: 100, status: "Moderate" },
            { time: "Day 1 - 10:00", city: "Nagpur", value: 38, aqi: 75, status: "Good" },
            { time: "Day 1 - 18:00", city: "Nagpur", value: 41, aqi: 81, status: "Good" },
            { time: "Day 2 - 10:00", city: "Nagpur", value: 44, aqi: 86, status: "Moderate" },
            { time: "Day 2 - 18:00", city: "Nagpur", value: 39, aqi: 77, status: "Good" }
        ]
    }
};
// Add Delhi data for 24-hour forecast
forecastData["24"]["NO2"].push(
    { time: "10:00", city: "Delhi", value: 40, aqi: 110, status: "Moderate" },
    { time: "14:00", city: "Delhi", value: 42, aqi: 115, status: "Moderate" },
    { time: "18:00", city: "Delhi", value: 45, aqi: 120, status: "Moderate" },
    { time: "22:00", city: "Delhi", value: 50, aqi: 125, status: "Moderate" }
);

forecastData["24"]["O3"].push(
    { time: "10:00", city: "Delhi", value: 30, aqi: 100, status: "Moderate" },
    { time: "14:00", city: "Delhi", value: 35, aqi: 105, status: "Moderate" },
    { time: "18:00", city: "Delhi", value: 40, aqi: 110, status: "Moderate" },
    { time: "22:00", city: "Delhi", value: 38, aqi: 108, status: "Moderate" }
);

// Add Delhi data for 48-hour forecast
forecastData["48"]["NO2"].push(
    { time: "Day 1 - 10:00", city: "Delhi", value: 40, aqi: 110, status: "Moderate" },
    { time: "Day 1 - 18:00", city: "Delhi", value: 45, aqi: 120, status: "Moderate" },
    { time: "Day 2 - 10:00", city: "Delhi", value: 50, aqi: 125, status: "Moderate" },
    { time: "Day 2 - 18:00", city: "Delhi", value: 55, aqi: 130, status: "Moderate" }
);

forecastData["48"]["O3"].push(
    { time: "Day 1 - 10:00", city: "Delhi", value: 30, aqi: 100, status: "Moderate" },
    { time: "Day 1 - 18:00", city: "Delhi", value: 35, aqi: 105, status: "Moderate" },
    { time: "Day 2 - 10:00", city: "Delhi", value: 40, aqi: 110, status: "Moderate" },
    { time: "Day 2 - 18:00", city: "Delhi", value: 38, aqi: 108, status: "Moderate" }
);




// City data
const cityData = {
    mumbai: {
        name: "Mumbai",
        currentAQI: 85,
        status: "Moderate",
        no2: 32,
        o3: 45,
        description: "Mumbai is experiencing moderate air quality. Sensitive individuals should limit outdoor activities during peak hours.",
        population: "20.4 million",
        area: "603.4 km²"
    },
    pune: {
        name: "Pune",
        currentAQI: 115,
        status: "Moderate",
        no2: 28,
        o3: 52,
        description: "Pune shows moderate air quality with elevated O₃ levels. Consider wearing masks during outdoor activities.",
        population: "3.1 million",
        area: "331.3 km²"
    },
    nagpur: {
        name: "Nagpur",
        currentAQI: 78,
        status: "Good",
        no2: 25,
        o3: 38,
        description: "Nagpur has good air quality today. Perfect conditions for outdoor activities and exercise.",
        population: "2.4 million",
        area: "227.4 km²"
    },
    nashik: {
        name: "Nashik",
        currentAQI: 82,
        status: "Good",
        no2: 30,
        o3: 42,
        description: "Nashik maintains good air quality. Safe for all outdoor activities including sports and recreation.",
        population: "1.5 million",
        area: "264.5 km²"
    },
    aurangabad: {
        name: "Aurangabad",
        currentAQI: 95,
        status: "Moderate",
        no2: 35,
        o3: 48,
        description: "Aurangabad has moderate air quality. Sensitive groups should take precautions during outdoor activities.",
        population: "1.2 million",
        area: "138.5 km²"
    },
    solapur: {
        name: "Solapur",
        currentAQI: 88,
        status: "Moderate",
        no2: 29,
        o3: 46,
        description: "Solapur shows moderate air quality. Generally acceptable for most people with minimal health concerns.",
        population: "950,000",
        area: "218.2 km²"
    },
    kolhapur: {
        name: "Kolhapur",
        currentAQI: 76,
        status: "Good",
        no2: 27,
        o3: 40,
        description: "Kolhapur enjoys good air quality. Excellent conditions for outdoor activities and exercise.",
        population: "550,000",
        area: "466.9 km²"
    },
    delhi: {
    name: "Delhi",
    currentAQI: 110, // you can change it to match your CSV latest AQI
    status: "Moderate",
    no2: 40,          // optional initial NO2 value
    o3: 25,           // optional initial O3 value
    description: "Delhi shows moderate air pollution today. Sensitive groups should take precautions outdoors.",
    population: "20.2 million",
    area: "1,484 km²"
}

};

// Update forecast table
function updateForecast() {
    const timeframe = document.getElementById('timeframe').value;
    const pollutant = document.getElementById('pollutant').value;
    const selectedCity = document.getElementById('citySelect').value; // added
    const tableBody = document.getElementById('forecastTableBody');
    const pollutantHeader = document.getElementById('pollutantHeader');
    
    // Update header
    pollutantHeader.textContent = `${pollutant} (µg/m³)`;
    
    // Get data
    const data = forecastData[timeframe][pollutant];
    
    // Clear existing rows
    tableBody.innerHTML = '';
    
    // Filter by selected city
    const cityDataFiltered = data.filter(row => row.city.toLowerCase() === selectedCity.toLowerCase());
    
    // Add new rows
    cityDataFiltered.forEach(row => {
        const tr = document.createElement('tr');
        
        const statusClass = row.status.toLowerCase().includes('good') ? 'status-good' :
                           row.status.toLowerCase().includes('moderate') ? 'status-moderate' : 'status-unhealthy';
        
        tr.innerHTML = `
            <td>${row.time}</td>
            <td>${row.city}</td>
            <td>${row.value}</td>
            <td>${row.aqi}</td>
            <td><span class="${statusClass}">${row.status}</span></td>
        `;
        
        tableBody.appendChild(tr);
    });
}

// updateForecast
function updatePollutantHeader() {
    const pollutant = document.getElementById('pollutant').value;
    const pollutantHeader = document.getElementById('pollutantHeader');
    pollutantHeader.textContent = `${pollutant} (µg/m³)`;
}


function drawChart(selectedPollutant, timeframe) {
    const selectedCity = document.getElementById('citySelect').value.toLowerCase();
    const data = forecastData[timeframe][selectedPollutant]
                    .filter(row => row.city.toLowerCase() === selectedCity);

    const labels = data.map(d => d.time);
    const values = data.map(d => d.value);
    const AQI = data.map(d => d.aqi);

    const ctx = document.getElementById("myChart").getContext("2d");

    if (window.myChartInstance) window.myChartInstance.destroy();

    window.myChartInstance = new Chart(ctx, {
        type: "line",
        data: {
            labels,
            datasets: [
                {
                    label: `${selectedPollutant} (µg/m³)`,
                    data: values,
                    borderColor: selectedPollutant === "NO2" ? "blue" : "green",
                    fill: false,
                    tension: 0.4 , 
                    pointRadius: 5,
                    pointHoverRadius: 7
                },
                {
                    label: "AQI",
                    data: AQI,
                    borderColor: "red",
                    fill: false,
                    tension: 0.4   // <-- smooth line
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' },
                title: { display: true, text: `Air Pollution Trends in ${selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)}` }
            },
            scales: { y: { beginAtZero: true } }
        }
    });
}



// Update city information
function updateCityInfo() {
    const selectedCity = document.getElementById('citySelect').value;
    const cityInfo = document.getElementById('cityInfo');
    const data = cityData[selectedCity];
    
    if (data) {
      const statusClass = data.status.toLowerCase() === 'good' ? 'good' :
                    data.status.toLowerCase() === 'moderate' ? 'moderate' : 'unhealthy';


        
        cityInfo.innerHTML = `
            <div class="city-details">
                <h2>${data.name}</h2>
                <div class="current-status">
                    <div class="aqi-display">
                        <span class="aqi-value aqi-indicator ${statusClass}">AQI: ${data.currentAQI}</span>
                        <span class="status-text">${data.status}</span>
                    </div>
                </div>
                <div class="pollutant-details">
                    <div class="pollutant-item">
                        <strong>NO₂:</strong> ${data.no2} µg/m³
                    </div>
                    <div class="pollutant-item">
                        <strong>O₃:</strong> ${data.o3} µg/m³
                    </div>
                </div>
                <div class="city-description">
                    <h4>Current Conditions</h4>
                    <p>${data.description}</p>
                </div>
                <div class="city-stats">
                    <div class="stat-item">
                        <strong>Population:</strong> ${data.population}
                    </div>
                    <div class="stat-item">
                        <strong>Area:</strong> ${data.area}
                    </div>
                </div>
            </div>
        `;
    }
}

// Initialize page functions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize forecast page if it exists
    if (document.getElementById('forecastTable')) {
        updateForecast();
         // Grab dropdowns only on forecast page
        const timeframeSelect = document.getElementById("timeframe");
        const pollutantSelect = document.getElementById("pollutant");
        const citySelect = document.getElementById("citySelect");
        const pollutantHeader = document.getElementById("pollutantHeader");

        // Add event listeners
        timeframeSelect.addEventListener("change", updateForecast);
        pollutantSelect.addEventListener("change", () => {
            updatePollutantHeader();
            updateForecast();
        });
        citySelect.addEventListener("change", updateForecast);
    }
    
    // Initialize cities page if it exists
if (document.getElementById('cityInfo')) {
    const citySelect = document.getElementById('citySelect');

    // Update chart and city info when city changes
    citySelect.addEventListener('change', () => {
        const pollutant = document.getElementById('pollutant').value;
        const timeframe = document.getElementById('timeframe').value;
        drawChart(pollutant, timeframe); // redraw chart for selected city
        updateCityInfo();                 // update city info box
    });

    // Initialize city info on page load
    updateCityInfo();
}

    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
        // Initialize chart on page load
    const pollutant = document.getElementById('pollutant').value;
    const timeframe = document.getElementById('timeframe').value;
    drawChart(pollutant, timeframe);

    // Update chart when pollutant changes
    document.getElementById('pollutant').addEventListener('change', () => {
        const pollutant = document.getElementById('pollutant').value;
        const timeframe = document.getElementById('timeframe').value;
        drawChart(pollutant, timeframe);
    });

    // Update chart when timeframe changes
    document.getElementById('timeframe').addEventListener('change', () => {
        const pollutant = document.getElementById('pollutant').value;
        const timeframe = document.getElementById('timeframe').value;
        drawChart(pollutant, timeframe);
    });

    
    // Add click handlers for city cards
    document.querySelectorAll('.city-card').forEach(card => {
        card.addEventListener('click', function() {
            const city = this.dataset.city;
            if (city) {
                // Highlight selected card
                document.querySelectorAll('.city-card').forEach(c => c.classList.remove('selected'));
                this.classList.add('selected');
                
                // Update city selector if it exists
                const citySelect = document.getElementById('citySelect');
                if (citySelect) {
                    citySelect.value = city;
                    updateCityInfo();
                }
            }
        });
    });
    
    // Add hover effects for info boxes
    document.querySelectorAll('.info-box').forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add notification interactions
    document.querySelectorAll('.notification-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.animation = 'pulse 0.3s ease-in-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });
    
    // Mobile menu functionality
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
});

// Add CSS animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .city-card.selected {
        border-color: var(--light-green);
        box-shadow: 0 10px 30px var(--shadow);
        transform: translateY(-2px);
    }
    
    .city-details {
        display: grid;
        gap: 1.5rem;
    }
    
    .current-status {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: linear-gradient(135deg, var(--light-blue), var(--light-green));
        border-radius: 10px;
    }
    
    .aqi-display {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .pollutant-details {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        padding: 1rem;
        background: #f8f9fa;
        border-radius: 10px;
    }
    
    .pollutant-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem;
        background: var(--white);
        border-radius: 5px;
    }
    
    .city-description h4 {
        color: var(--dark-text);
        margin-bottom: 0.5rem;
    }
    
    .city-stats {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    
    .stat-item {
        padding: 1rem;
        background: #f8f9fa;
        border-radius: 8px;
        text-align: center;
    }
    
    @media (max-width: 768px) {
        .pollutant-details,
        .city-stats {
            grid-template-columns: 1fr;
        }
        
        .aqi-display {
            flex-direction: column;
            text-align: center;
        }
    }
`;
document.head.appendChild(style);

// Export functions for global access
window.updateForecast = updateForecast;
window.updateCityInfo = updateCityInfo;