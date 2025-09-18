var weather = {} ;

getWeather() ;

async function getWeather(city = "London"){
  var inputCity = document.getElementById("searchInput").value;
  var res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=1ce21923aeec45019ff193353252009&q=${city}&days=3&aqi=no&alerts=no`) ;
  var data = await res.json();

  weather = data;
  displayData()

if (inputCity === "") {
    getWeather("London");
  } 
  
  else {
    getWeather(inputCity);
  }

document.getElementById("searchInput").addEventListener("input", function () {
  getWeather(this.value);
});
}



function displayData(){

  var cartona ="" ;

  cartona += `
    <div class="card col-md-3 p-4 rounded-start ">
      <div class="header d-flex justify-content-between text-white">
        <h6>${new Date(weather.forecast.forecastday[0].date).toLocaleDateString("en-US", { weekday: "long" })}</h6>
        <p>${weather.forecast.forecastday[0].date}</p>
      </div>

      <h5 class="text-start text-secondary mt-3">${weather.location.name}</h5>
      <span class="fs-1 text-white">${weather.current.temp_c}°C 
        <img src="https:${weather.current.condition.icon}" alt="icon">
      </span>
      <p class="text-info fs-6 mt-5 text-start">${weather.current.condition.text}</p>

      <div class="d-flex justify-content-start text-secondary mt-5">
        <small><i class="fas fa-tint fs-5 me-2 ms-2"></i> ${weather.current.humidity}%</small>
        <small><i class="fas fa-wind fs-5 me-2 ms-2"></i> ${weather.current.wind_kph}km/h</small>
        <small><i class="fas fa-compass fs-5 me-2 ms-2"></i> ${weather.current.wind_dir}</small>
      </div>
    </div>
  `;

  cartona += `
    <div class=" cir col-md-3 p-4 text-center ">
      <header>
        <h6 class="text-white">${new Date(weather.forecast.forecastday[1].date).toLocaleDateString("en-US", { weekday: "long" })}</h6>
      </header>
      <div class="mt-5">
        <h2><img src="https:${weather.forecast.forecastday[1].day.condition.icon}" alt="icon"></h2>
        <h5 class="text-white">${weather.forecast.forecastday[1].day.maxtemp_c}°C</h5>
        <small class="text-white">${weather.forecast.forecastday[1].day.mintemp_c}°C</small>
        <p class="text-info mt-4">${weather.forecast.forecastday[1].day.condition.text}</p>
      </div>
    </div>
  `;


  cartona += `
    <div class="card col-md-3 p-4 rounded-end me-5 text-center">
      <header>
        <h6 class="text-white">${new Date(weather.forecast.forecastday[2].date).toLocaleDateString("en-US", { weekday: "long" })}</h6>
      </header>
      <div class="mt-5">
        <h2><img src="https:${weather.forecast.forecastday[2].day.condition.icon}" alt="icon"></h2>
        <h5 class="text-white">${weather.forecast.forecastday[2].day.maxtemp_c}°C</h5>
        <small class="text-white">${weather.forecast.forecastday[2].day.mintemp_c}°C</small>
        <p class="text-info mt-4">${weather.forecast.forecastday[2].day.condition.text}</p>
      </div>
    </div>
  `;

  document.querySelector(".weather").innerHTML = cartona;
}
