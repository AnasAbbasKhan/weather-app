function getWeather() {
    let city = document.getElementById("temp1").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    axios.get(`https://api.weatherapi.com/v1/current.json?key=d460c956b72a48cca67133804250610&q=${city}&aqi=no`)
        .then(function (response) {

            let data = response.data;

            document.getElementById("res").innerHTML = `
                <b>City:</b> ${data.location.name} <br>
                <b>Temperature:</b> ${data.current.temp_c} °C <br>
                <b>Condition:</b> ${data.current.condition.text} <br>
                <b>Humidity:</b> ${data.current.humidity}% <br>
                <b>Wind:</b> ${data.current.wind_kph} kph <br>
                <b>Last Updated:</b> ${data.current.last_updated}
            `;
        })
        .catch(function (error) {
            alert("City not found ❌");
            console.log(error);
        });
}
