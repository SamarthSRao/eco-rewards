async function getWeatherData() {
    try {
        // Fetch from your own backend API route
        const response = await fetch('/api/weather');
        const data = await response.json();

        // Check if the response is successful
        if (response.ok) {
            console.log('Weather Data:', data);

            // Access and display specific data points
            const location = data.location;
            const current = data.current;
            const forecast = data.forecast.forecastday[0]; // Get the first day's forecast

            document.getElementById('location').textContent = `Location: ${location.name}, ${location.country}`;
            document.getElementById('temp').textContent = `Temperature: ${current.temp_c}°C`;
            document.getElementById('condition').textContent = `Condition: ${current.condition.text}`;
            document.getElementById('humidity').textContent = `Humidity: ${current.humidity}%`;
            document.getElementById('forecast-high').textContent = `High: ${forecast.day.maxtemp_c}°C`;
            document.getElementById('forecast-low').textContent = `Low: ${forecast.day.mintemp_c}°C`;
        } else {
            document.getElementById('weather-info').textContent = 'Error fetching weather data.';
            console.error('Server error:', data.error);
        }
    } catch (error) {
        document.getElementById('weather-info').textContent = 'Could not connect to the server.';
        console.error('Fetch error:', error);
    }
}

getWeatherData(); // Call the function to fetch data when the page loads