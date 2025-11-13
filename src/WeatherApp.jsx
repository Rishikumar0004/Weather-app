import SearchBox from "./searchBox";
import InfoBox from "./infoBox";
import { useState } from "react";
import "./WeatherApp.css";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Suriya",
        feelslike: 33.56,
        humidity: 79,
        temp: 28.64,
        tempMax: 28.64,
        tempMin: 28.64,
        weather: "overcast clouds",
    });

let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
};

    return(
        <div className="container" 
        style={{textAlign:"center"}}>
            <h2>Weather App</h2>
            <SearchBox updateInfo={ updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}