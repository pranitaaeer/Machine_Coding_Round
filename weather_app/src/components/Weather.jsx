import { useState } from 'react'

const Weather = () => {
   const [city,setCity]=useState("")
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
          <button>Search</button>
          </div>
         </div>
         <div className='container'>
            <div className="bottom-section">
            <div className='heading'>
             <h1>Mumbai ,IN</h1>
            </div>
            <div className='data'>
                <img
                    src="https://openweathermap.org/img/wn/02d@2x.png"
                    alt="Cloudy weather"
                />
                <div className='temp'>
                <h1>29°C</h1>
                <p>Few clouds</p>
                </div>

            </div>

            <div className='meta-data'>
                <p>Feels Like:32°C</p>
                <p>Humidity:70%</p>
                <p>Wind Speed:4.1 m/s</p>

            </div>
            
         </div>
         </div>

    </div>
    </div>
    
  )
}

export default Weather