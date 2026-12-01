// Global State
const state = {
    apiKey: localStorage.getItem('skyflow_openweather_key') || '',
    lastCity: localStorage.getItem('skyflow_last_city') || 'New York'
};

// Weather Condition ID to SVG Map
const weatherIcons = {
    // Clear
    clearDay: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-sun"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>`,
    clearNight: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6.36 6.36 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`,
    // Clouds
    partlyCloudyDay: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-cloud"><path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41" stroke="var(--accent-gold)"></path><circle cx="12" cy="12" r="4" stroke="var(--accent-gold)"></circle><path d="M17 19.82A5 5 0 0 0 18 10h-1.26A8 8 0 1 0 4 15.25a5 5 0 0 0 5.3 4.57H17Z" stroke="#94a3b8"></path></svg>`,
    partlyCloudyNight: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-cloud"><path d="M12 3a4.5 4.5 0 0 0 5 5 6 6 0 0 1-5-5Z" stroke="#e2e8f0"></path><path d="M17 19.82A5 5 0 0 0 18 10h-1.26A8 8 0 1 0 4 15.25a5 5 0 0 0 5.3 4.57H17Z" stroke="#94a3b8"></path></svg>`,
    cloudy: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-cloud"><path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.47 0-.89.09-1.3.26A7 7 0 0 0 1 11.5c0 2.79 2.54 4.5 5 4.5h11.5z"></path></svg>`,
    // Rain
    rain: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-cloud"><path d="M17.5 14.5A3.5 3.5 0 0 0 21 11c0-2.79-2.54-4.5-5-4.5-.47 0-.89.09-1.3.26A7 7 0 0 0 1 7c0 2.79 2.54 4.5 5 4.5h11.5z" stroke="#94a3b8"></path><path d="M8 17l-1 3M12 18l-1 3M16 17l-1 3" stroke="var(--accent-primary)"></path></svg>`,
    // Thunderstorm
    thunderstorm: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-cloud"><path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 8.58" stroke="#94a3b8"></path><path d="M13 11l-4 6h3l-2 5 6-7h-3l2-4" fill="var(--accent-gold)" stroke="var(--accent-gold)"></path></svg>`,
    // Snow
    snow: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-cloud"><path d="M17.5 14.5A3.5 3.5 0 0 0 21 11c0-2.79-2.54-4.5-5-4.5-.47 0-.89.09-1.3.26A7 7 0 0 0 1 7c0 2.79 2.54 4.5 5 4.5h11.5z" stroke="#94a3b8"></path><path d="M8 18h.01M12 19h.01M16 18h.01M10 21h.01M14 21h.01" stroke="#e2e8f0" stroke-width="3"></path></svg>`,
    // Atmosphere (Fog/Mist)
    fog: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="weather-svg-cloud"><path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.47 0-.89.09-1.3.26A7 7 0 0 0 1 11.5c0 2.79 2.54 4.5 5 4.5h11.5z"></path><line x1="5" y1="21" x2="19" y2="21"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`
};

// DOM Elements
const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const alertContainer = document.getElementById('alertContainer');
const alertMessage = document.getElementById('alertMessage');
const weatherDisplay = document.getElementById('weatherDisplay');
const cityNameEl = document.getElementById('cityName');
const currentDateEl = document.getElementById('currentDate');
const weatherIconEl = document.getElementById('weatherIcon');
const tempValEl = document.getElementById('tempVal');
const weatherConditionEl = document.getElementById('weatherCondition');
const valHumidityEl = document.getElementById('valHumidity');
const valWindEl = document.getElementById('valWind');

// Settings modal elements
const settingsToggleBtn = document.getElementById('settingsToggleBtn');
const settingsModal = document.getElementById('settingsModal');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const keyForm = document.getElementById('keyForm');
const apiKeyInput = document.getElementById('apiKeyInput');

// Helper: Show Alert Message
function showAlert(message) {
    alertMessage.textContent = message;
    alertContainer.classList.remove('hidden');
}

// Helper: Hide Alert Message
function hideAlert() {
    alertContainer.classList.add('hidden');
}

// Helper: Get Icon based on ID and day/night state (icon code ending with 'd' or 'n')
function chooseIcon(weatherId, iconCode) {
    const isDay = iconCode.endsWith('d');
    
    if (weatherId === 800) {
        return isDay ? weatherIcons.clearDay : weatherIcons.clearNight;
    }
    if (weatherId >= 801 && weatherId <= 803) {
        return isDay ? weatherIcons.partlyCloudyDay : weatherIcons.partlyCloudyNight;
    }
    if (weatherId === 804) {
        return weatherIcons.cloudy;
    }
    if (weatherId >= 200 && weatherId <= 299) {
        return weatherIcons.thunderstorm;
    }
    if ((weatherId >= 300 && weatherId <= 399) || (weatherId >= 500 && weatherId <= 599)) {
        return weatherIcons.rain;
    }
    if (weatherId >= 600 && weatherId <= 699) {
        return weatherIcons.snow;
    }
    if (weatherId >= 700 && weatherId <= 799) {
        return weatherIcons.fog;
    }
    return weatherIcons.cloudy; // Fallback
}

// API Call: Fetch Weather
async function fetchWeather(city) {
    if (!state.apiKey) {
        showAlert('API Key is missing. Click the settings gear icon to configure it.');
        weatherDisplay.classList.add('hidden');
        showSettings();
        return;
    }

    hideAlert();
    weatherDisplay.classList.add('hidden'); // Show loading feel or transition

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${state.apiKey}`;
        const res = await fetch(url);
        
        if (res.status === 401) {
            showAlert('Invalid API Key. Please verify your OpenWeather API Key in Settings.');
            showSettings();
            return;
        }
        
        if (res.status === 404) {
            showAlert(`City "${city}" not found. Please double-check the spelling.`);
            return;
        }

        if (!res.ok) {
            showAlert('An error occurred while fetching weather data. Please try again.');
            return;
        }

        const data = await res.json();
        renderWeather(data);
        
        // Cache successful city search
        state.lastCity = city;
        localStorage.setItem('skyflow_last_city', city);

    } catch (err) {
        console.error(err);
        showAlert('Failed to connect to weather service. Please check your internet connection.');
    }
}

// UI Render: Populate Weather Cards
function renderWeather(data) {
    const temp = Math.round(data.main.temp);
    const humidity = data.main.humidity;
    const windSpeed = Math.round(data.wind.speed * 3.6); // m/s to km/h conversion
    const condition = data.weather[0].description;
    const weatherId = data.weather[0].id;
    const iconCode = data.weather[0].icon;

    // Date formatting
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    const dateStr = new Date().toLocaleDateString('en-US', options);

    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    currentDateEl.textContent = dateStr;
    tempValEl.textContent = temp;
    weatherConditionEl.textContent = condition;
    valHumidityEl.textContent = `${humidity}%`;
    valWindEl.textContent = `${windSpeed} km/h`;
    
    // Choose and render SVG Icon
    weatherIconEl.innerHTML = chooseIcon(weatherId, iconCode);

    weatherDisplay.classList.remove('hidden');
}

// Modal Controllers
function showSettings() {
    apiKeyInput.value = state.apiKey;
    settingsModal.classList.remove('hidden');
}

function hideSettings() {
    settingsModal.classList.add('hidden');
}

// Event: Settings panel toggle
settingsToggleBtn.addEventListener('click', showSettings);
closeSettingsBtn.addEventListener('click', hideSettings);

// Close settings if click outside modal body
settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
        hideSettings();
    }
});

// Event: Save API Key Form Submit
keyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newKey = apiKeyInput.value.trim();
    
    if (!newKey) {
        alert('Please enter a valid API Key.');
        return;
    }

    state.apiKey = newKey;
    localStorage.setItem('skyflow_openweather_key', newKey);
    hideSettings();
    hideAlert();
    
    // Attempt to load weather with the new key
    if (state.lastCity) {
        fetchWeather(state.lastCity);
    }
});

// Event: Search Weather Submit
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();

    // Form Validation
    if (!city) {
        showAlert('Please enter a city name.');
        return;
    }

    fetchWeather(city);
});

// Init on Load
window.addEventListener('DOMContentLoaded', () => {
    if (!state.apiKey) {
        showAlert('Welcome! Please configure your OpenWeather API Key to get started.');
        showSettings();
    } else {
        fetchWeather(state.lastCity);
    }
});
