let btn = document.getElementById("btn");

btn.addEventListener("click", async function () {

    let city = document.getElementById("city").value;

    let apiKey = "87d933bc031e64bb9ab5abb0a610601d";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);

    let data = await response.json();
   let weather = data.weather[0].main;

if(weather == "Clouds"){
    document.body.style.backgroundImage =
    "url('clouds.jpg')";
}

else if(weather == "Rain"){
    document.body.style.backgroundImage =
    "url('rain1.jpg')";
}

else if(weather == "Clear"){
    document.body.style.backgroundImage =
    "url('weather1.jpg')";
}

else{
    document.body.style.backgroundImage =
    "url('sun.jpg')";
}


    document.getElementById("temp").innerText =
    "Temperature : " + data.main.temp + " °C";

    document.getElementById("weather").innerText =
    "Weather : " + data.weather[0].main;
     
    document.getElementById("humidity").innerText =
"Humidity : " + data.main.humidity + "%";

document.getElementById("wind").innerText =
"Wind Speed : " + data.wind.speed + " km/h";
      
    let icon = data.weather[0].icon;

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

});

