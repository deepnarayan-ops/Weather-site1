const apiKey = "8ab40d7c9d2844b0f1caa9b663c2cd30"; 


const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#getWeatherBtn");
const weatherCard = document.querySelector("#weatherCard");
const errorMsg = document.querySelector("#errorMsg");

async function checkWeather(city) {
    if (city){
        try {
          const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`);
          const data = await response.json();

          if (!response.ok) {
              console.error("API Error Details:", data.message);
              errorMsg.innerText = "Invalid City Name!!";
              errorMsg.style.display = "block";
              weatherCard.style.display = "none";
              return;
          }

          console.log(data);
          document.querySelector("#cityName").textContent = data.name;
          document.querySelector("#temp").textContent = Math.round(data.main.temp) + "°C";
          document.querySelector("#humidity").textContent = data.main.humidity + "%";
          document.querySelector("#skyType").textContent = data.weather[0].main;

          const iconCode = data.weather[0].icon;
          document.querySelector("#weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

          weatherCard.style.display = "block";
          errorMsg.style.display = "none";

        } 

        catch (error) {
        console.error("Network/CORS Error:", error);
        errorMsg.innerText = error;
        errorMsg.style.display = "block";
        }

    }
    else{
        errorMsg.innerText = "Enter A Valid City!!";
        errorMsg.style.display = "block";
    }
    
}

searchBtn.addEventListener("click", () => checkWeather(cityInput.value.trim()));

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkWeather(cityInput.value.trim());
});