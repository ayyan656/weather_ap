async function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("result");

  if (!city) {
    result.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  try {
    const res = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await res.json();

    const weather = data.current_condition[0];
    const area = data.nearest_area[0];

    const tempC = weather.temp_C;
    const tempF = weather.temp_F;
    const humidity = weather.humidity;
    const wind = weather.windspeedKmph;
    const precipitation = weather.precipMM;
    const lat = area.latitude;
    const lon = area.longitude;

    result.innerHTML = `
          <p class="temp">🌡️ ${tempC}°C / ${tempF}°F</p>
          <div class="info">🌧️ Precipitation: ${precipitation} mm</div>
          <div class="info">💧 Humidity: ${humidity}%</div>
          <div class="info">🌬️ Wind: ${wind} km/h</div>
          <div class="info">📍 ${city}</div>
          <div class="info">🗺️ Lat: ${lat}, Lon: ${lon}</div>
        `;
  } catch (error) {
    console.error(error);
    result.innerHTML = "<p>Something went wrong.</p>";
  }
}
