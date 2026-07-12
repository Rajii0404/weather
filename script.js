const apiKey = "71d457b83d7a83bca2f8141c132b07cd";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

// Search Button
searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value.trim());
});

// Enter Key
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        getWeather(cityInput.value.trim());
    }
});

async function getWeather(cityName) {

    if (cityName === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        // Weather Details
        city.innerHTML = data.name;
        temp.innerHTML = `${data.main.temp} °C`;
        condition.innerHTML = data.weather[0].main;
        humidity.innerHTML = `${data.main.humidity}%`;
        wind.innerHTML = `${data.wind.speed} km/h`;

        // Weather Icon
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        // Dynamic Background
        const weather = data.weather[0].main;

        if (weather === "Clear") {
            document.body.style.background =
                "linear-gradient(135deg, #56CCF2, #2F80ED)";
        }
        else if (weather === "Clouds") {
            document.body.style.background =
                "linear-gradient(135deg, #757F9A, #D7DDE8)";
        }
        else if (weather === "Rain" || weather === "Drizzle") {
            document.body.style.background =
                "linear-gradient(135deg, #4B79A1, #283E51)";
        }
        else if (weather === "Thunderstorm") {
            document.body.style.background =
                "linear-gradient(135deg, #232526, #414345)";
        }
        else if (weather === "Snow") {
            document.body.style.background =
                "linear-gradient(135deg, #E6DADA, #274046)";
        }
        else {
            document.body.style.background =
                "linear-gradient(135deg, #4facfe, #00f2fe)";
        }

    } catch (error) {
        alert(error.message);
    }
}