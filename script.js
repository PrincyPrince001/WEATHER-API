document.addEventListener('DOMContentLoaded', function() {
    // API configuration
    const apiKey = '797363c4a39eb8c01c7c2c21c53fd43b'; // Replace with your OpenWeatherMap API key
    const baseUrl = 'https://api.openweathermap.org/data/2.5/weather';
    
    // DOM elements
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    const locationButtons = document.getElementById('location-buttons');
    
    // Predefined locations
    const popularLocations = [
        { name: 'New York', country: 'US' },
        { name: 'London', country: 'GB' },
        { name: 'Tokyo', country: 'JP' },
        { name: 'Paris', country: 'FR' },
        { name: 'Sydney', country: 'AU' },
        { name: 'Dubai', country: 'AE' },
        { name: 'Rio de Janeiro', country: 'BR' },
        { name: 'Cape Town', country: 'ZA' }
    ];
    
    // Initialize the app
    function init() {
        // Create quick location buttons
        popularLocations.forEach(location => {
            const button = document.createElement('button');
            button.className = 'location-btn';
            button.textContent = location.name;
            button.addEventListener('click', () => {
                getWeatherData(location.name, location.country);
            });
            locationButtons.appendChild(button);
        });
        
        // Set current date
        updateDate();
        
        // Set event listeners
        searchBtn.addEventListener('click', searchWeather);
        cityInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') searchWeather();
        });
        
        // Load default location (London)
        getWeatherData('London', 'GB');
    }
    
    // Search weather function
    function searchWeather() {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
            cityInput.value = '';
        }
    }
    
    // Fetch weather data
    function getWeatherData(city, countryCode = '') {
        const query = countryCode ? `${city},${countryCode}` : city;
        const url = `${baseUrl}?q=${query}&units=metric&appid=${apiKey}`;
        
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('City not found. Please try another location.');
                }
                return response.json();
            })
            .then(data => {
                displayWeather(data);
            })
            .catch(error => {
                alert(error.message);
                console.error('Error fetching weather data:', error);
            });
    }
    
    // Display weather data
    function displayWeather(data) {
        document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;
        document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById('description').textContent = data.weather[0].description;
        
        // Weather icon
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
        document.getElementById('icon').innerHTML = `<img src="${iconUrl}" alt="${data.weather[0].main}">`;
        
        // Additional info
        document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
        document.getElementById('wind').textContent = `Wind: ${data.wind.speed} km/h`;
        document.getElementById('feels-like').textContent = `Feels like: ${Math.round(data.main.feels_like)}°C`;
        
        // Change background based on weather
        updateBackground(data.weather[0].main);
    }
    
    // Update date display
    function updateDate() {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const today = new Date().toLocaleDateString('en-US', options);
        document.getElementById('date').textContent = today;
    }
    
    // Change background based on weather condition
    function updateBackground(weatherCondition) {
        const body = document.body;
        let gradient;
        
        switch(weatherCondition.toLowerCase()) {
            case 'clear':
                gradient = 'linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%)';
                break;
            case 'clouds':
                gradient = 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)';
                break;
            case 'rain':
                gradient = 'linear-gradient(135deg, #4b79cf 0%, #283e51 100%)';
                break;
            case 'snow':
                gradient = 'linear-gradient(135deg, #e6e9f0 0%, #eef1f5 100%)';
                break;
            case 'thunderstorm':
                gradient = 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)';
                break;
            default:
                gradient = 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
        }
        
        body.style.background = gradient;
    }
    
    // Initialize the app
    init();
});