
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({city:"Belgaum",
        feelslike:25,
        temp:25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity:28,
        weather:"haze"}
        );
        let updateInfo=(newInfo)=>{
            setWeatherInfo(newInfo);
        }

return (<div style={{textAlign:"center"}}>
        <h2>Weather App by Cloud</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo} />
        </div>
    );
}