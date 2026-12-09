
// Select the HTML elements
const cityInput = document.querySelector("#city");
const searchButton = document.querySelector("#search-city");
const weatherButton = document.querySelector("#get-weather");
const results = document.querySelector("#results");

// Store the selected city's location
let selectedLocation = null;


// ENDPOINT 1: Search for a city
searchButton.addEventListener("click", function() {

    const city = cityInput.value.trim();

    if (city === "") {
        results.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    results.innerHTML = "<p>Searching for city...</p>";

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`)
        .then(function(response) {

            if (!response.ok) {
                throw new Error("Could not find city data.");
            }

            return response.json();
        })
        .then(function(data) {

            results.innerHTML = "";

            if (!data.results || data.results.length === 0) {
                results.innerHTML = "<p>No cities found. Try another name.</p>";
                return;
            }

            data.results.forEach(function(location) {

                const cityInfo = document.createElement("p");

                cityInfo.innerText =
                    location.name + ", " +
                    location.country;

                const selectButton = document.createElement("button");

                selectButton.innerText = "Select City";

                selectButton.addEventListener("click", function() {

                    selectedLocation = location;

                    results.innerHTML =
                        `<p>Selected: ${location.name}, ${location.country}</p>
                         <p>Now select Weather Forecast to see the weather.</p>`;
                });

                results.appendChild(cityInfo);
                results.appendChild(selectButton);
            });
        })
        .catch(function(error) {

            console.error("City search error:", error);

            results.innerHTML =
                "<p>There was a problem searching for the city.</p>";
        });
});


// ENDPOINT 2: Get the weather forecast
weatherButton.addEventListener("click", function() {

    if (selectedLocation === null) {
        results.innerHTML =
            "<p>Please find and select a city first.</p>";
        return;
    }

    results.innerHTML = "<p>Loading weather...</p>";

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}&current=temperature_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`)
        .then(function(response) {

            if (!response.ok) {
                throw new Error("Could not retrieve weather data.");
            }

            return response.json();
        })
        .then(function(data) {

            results.innerHTML = `
                <h3>Weather for ${selectedLocation.name}</h3>

                <p>Current Temperature:
                ${data.current.temperature_2m} °C</p>

                <p>Wind Speed:
                ${data.current.wind_speed_10m} km/h</p>

                <p>Today's High:
                ${data.daily.temperature_2m_max[0]} °C</p>

                <p>Today's Low:
                ${data.daily.temperature_2m_min[0]} °C</p>
            `;
        })
        .catch(function(error) {

            console.error("Weather error:", error);

            results.innerHTML =
                "<p>There was a problem loading the weather.</p>";
        });
});
