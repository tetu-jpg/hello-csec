const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search');
const eraseBtn = document.getElementById('erase-btn');
const locationLabel = document.getElementById('location');
const errorMsg = document.getElementById('error');
const tempEl = document.getElementById('temp');
const weatherTypeEl = document.getElementById('weather-type');
const windEl = document.getElementById('wind');
const humidityEl = document.getElementById('humidity');
const feelsLikeEl = document.getElementById('feels-like');
const daysInfoEl = document.getElementById('days-info');
const dateEl = document.getElementById('date');


const weatherCodes = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime Fog',
    51: 'Light Drizzle',
    53: 'Drizzle',
    55: 'Heavy Drizzle',
    61: 'Light Rain',
    63: 'Rain',
    65: 'Heavy Rain',
    71: 'Light Snow',
    73: 'Snow',
    75: 'Heavy Snow',
    80: 'Rain Showers',
    81: 'Heavy Showers',
    95: 'Thunderstorm',
    96: 'Storm with Hail'
};

function getWeatherText(code) {
    return weatherCodes[code] || 'Cloudy';
}

async function fetchWeather(city) {
    errorMsg.textContent = '';

    try {
       
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            errorMsg.textContent = `City "${city}" not found. Try another name.`;
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

       
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max&timezone=auto`
        );
        const data = await weatherRes.json();

        const todayIso = data.current.time
    ? data.current.time.slice(0, 10)
    : new Date().toISOString().slice(0, 10);

        const todayDate = new Date(`${todayIso}T00:00:00`);
        const formattedDate = todayDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
    });
        
        locationLabel.textContent = `${name}, ${country}`;
        tempEl.innerHTML = `${Math.round(data.current.temperature_2m)}°<span>c</span>`;
        weatherTypeEl.textContent = getWeatherText(data.current.weather_code);
        windEl.textContent = `${data.current.wind_speed_10m} km/h`;
        humidityEl.textContent = `${data.current.relative_humidity_2m}%`;
        feelsLikeEl.textContent = `${Math.round(data.current.apparent_temperature)}°`;
        dateEl.textContent = formattedDate;
    dateEl.classList.add('is-today');
        
        daysInfoEl.innerHTML = '';
        for (let i = 0; i < 6; i++) {
    const isoDay = data.daily.time[i];
    const isToday = isoDay === todayIso;
    const date = new Date(`${isoDay}T00:00:00`);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    const condition = getWeatherText(data.daily.weather_code[i]);
    const maxTemp = Math.round(data.daily.temperature_2m_max[i]);

    const dayCard = document.createElement('div');
    dayCard.className = isToday ? 'days is-today' : 'days';
    dayCard.innerHTML = `
        <div>
            <p class="day">${dayName}${isToday ? ' · Today' : ''}</p>
            <p class="condition">${condition}</p>
        </div>
        <span class="day-temp">${maxTemp}°</span>
    `;
    daysInfoEl.appendChild(dayCard);
}

    } catch (err) {
        errorMsg.textContent = 'Could not load weather data. Check your internet connection.';
    }
}

function handleSearch() {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
}

searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
});
eraseBtn.addEventListener('click', () => {
    cityInput.value = '';
    cityInput.focus();
});


fetchWeather('Adama');