import { useState } from 'react'
import axios from "axios"

const Weather = () => {
   const [city,setCity]=useState("")
   const [weather,setWeather]=useState(null)
   const [loading,setLoading]=useState(false)
   const [err,setErr]=useState("")

   const API_KEY=import.meta.env.VITE_WEATHER_API_KEY

   const getWeather= async()=>{
       if(!city.trim()){
        setErr("please Enter city name")
        return
       }
       try {
        setErr("")
        setLoading(true)
        setWeather(null)

        const res=await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`)
        if(!res){
            throw new Error(res.data.message || "Unable to fetch weather")
        }
        setWeather(res.data)
       } catch (error) {
        setErr(error.message)
       }finally{
        setLoading(false)
       }
   }
  return (
    <div className='main'>
        <div className="box">
         <div className="top-section">
         <div className='heading'>
             <h1>Weather App</h1>
         </div>
          <div className="search-box">
            <input  
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e)=>setCity(e.target.value)}
          />
          <button onClick={getWeather}>{loading? "searching.." : "search"}</button>
           {err && <p className='err'>{err}</p>}
          </div>
         </div>
        
        {weather ? (
            <div className='container'>
            <div className="bottom-section">
            <div className='heading'>
             <h1>{weather.name},{weather.sys.country}</h1>
            </div>
            <div className='data'>
                <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt={weather.weather[0].description}
                />
                <div className='temp'>
                <h1>{Math.round(weather.main.temp)}°C</h1>
                <p>{weather.weather[0].description}</p>
                </div>

            </div>

            <div className='meta-data'>
                <p>Feels Like: {weather.main.feels_like}°C</p>
                <p>Humidity: {weather.main.humidity}%</p>
                <p>Wind Speed: {weather.wind.speed} m/s</p>

            </div>
            
            </div>
        </div>
        ) :(
            <div className='container'>
            <div className="bottom-section">
             
             <h1 className='default-heading'>check today's Weather</h1>
              <div className='img-div'>
                <img
                    src="https://openweathermap.org/img/wn/02d@2x.png"
                    alt="Cloudy weather"
                    className='weather-icon'
                />
              </div>
             <p className='default-data'>Enter the city in input box to check weather</p>
            
            </div>
        </div>
        )}

    </div>
    </div>
    
  )
}

export default Weather