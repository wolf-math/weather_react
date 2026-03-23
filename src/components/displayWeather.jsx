import {useEffect, useState} from "react"
import './displayWeather.scss'

const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY

const temp_conv = (metric_temp) => (9/5) * metric_temp + 32
const speed_conv = (kmh) => 0.621371 * kmh 


async function fetchWeather(loc) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${loc.lat}&lon=${loc.lon}&units=metric&appid=${apiKey}`
  );
  const data = await response.json();

  console.log(data)

  const metric_data = {
    unit: "metric",
    clouds: data.clouds.all,
    description: data.weather[0].description,
    temp: `${data.main.temp.toFixed(1)}° C`,
    pressure: data.main.pressure.toFixed(1),
    humidity: `${data.main.humidity.toFixed(1)}%`,
    feelsLike: `${data.main.feels_like.toFixed(1)}° C`,
    wind: `${data.wind.speed.toFixed(1)} kmh`,
    wind_dir: data.wind.deg
  }

  const imperial_data = {
    unit: "imperial",
    clouds: data.clouds.all,
    description: data.weather[0].description,
    temp: `${temp_conv(data.main.temp).toFixed(1)}° F`,
    pressure: data.main.pressure.toFixed(1),
    humidity: `${data.main.humidity.toFixed(1)}%`,
    feelsLike: `${temp_conv(data.main.feels_like).toFixed(1)}° F`,
    wind: `${speed_conv(data.wind.speed).toFixed(1)} mph`,
    wind_dir: data.wind.deg
  }

  return {metric_data, imperial_data};
}

export default function DisplayWeather ({city, setBg}) {

  const [weather, setWeather] = useState('')
  const [allWeather, setAllWeather] = useState('')
  
  useEffect(() => {
    async function getData() {
      const res = await fetchWeather(city)
      setAllWeather(res)
      setWeather(res.metric_data)
      const desc = res.imperial_data.description
      console.log(desc)
      if (desc.includes('rain')) {
        setBg('rain')
      } else if (desc.includes('snow')) {
        setBg('snow')
      } else if (desc.includes('storm')) {
        setBg('storm')
      } else {
        setBg('clear')
      }
    }
    
    if (city) {
      getData()
    }
  }, [city, setBg])
  
  const toggleUnit = () => {
    weather.unit === "metric" 
    ? setWeather(allWeather.imperial_data) 
    : setWeather(allWeather.metric_data)
  }

  return (
    <>
      Metric 
      <label className="switch" onChange={toggleUnit}>
        <input type="checkbox"/>
        <span className="slider round"></span>
      </label> 
      Imperial

      {/* <h3>{weather.unit}</h3> */}
      <h2>Weather: {weather ? weather?.description : ''}</h2>
      <h3>Temp: {weather ? weather?.temp : ''}</h3>
      <h3>Humidity: {weather ? weather?.humidity : ''}</h3>
      <h3>Wind: {weather ? weather?.wind : ''}</h3>
    </>
  )
}