const apiKey = "479f005968eea4de249a6e98fcacf5fb";

// City Weather
async function getWeather() {
  const city = document.getElementById("city").value;
  if (city === "") {
    alert("Enter city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  fetchWeather(url);
}

// Location Weather
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
      fetchWeather(url);
    }, () => {
      document.getElementById("weatherResult").innerHTML = "<p style='color: red;'>❌ Location access denied</p>";
    });
  } else {
    document.getElementById("weatherResult").innerHTML = "<p style='color: red;'>❌ Geolocation not supported</p>";
  }
}

//  Fetch & Display Weather
async function fetchWeather(url) {
  try {
    document.getElementById("weatherResult").innerHTML = "<p>Loading...</p>";
    
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("weatherResult").innerHTML = `<p style='color: red;'>❌ Error: ${data.message}</p>`;
      return;
    }

    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("weatherResult").innerHTML = `
      <h3>${data.name}</h3>
      <img src="${iconUrl}" class="weather-icon">
      <p>🌡 Temp: ${data.main.temp} °C</p>
      <p>☁ Weather: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    console.log(error);
    document.getElementById("weatherResult").innerHTML = `<p style='color: red;'>❌ Error: ${error.message}</p>`;
  }
}
