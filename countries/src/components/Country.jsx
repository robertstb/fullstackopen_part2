import { useEffect, useState } from 'react'
import weatherService from '../services/weatherService'

const Country = ({country}) => {
  const [weather, setWeather] = useState([])
  
  // API call to get the Weather data
  useEffect(() => {
  weatherService
    .getWeather(country.latlng[0], country.latlng[1])
    .then(response => {
      setWeather(response.data)
    })
    .catch(error => 
      console.log('Error occurred', error)
    )
  }, [])

  return (
    <div>
        <h2>{country.name.common}</h2>
        <p>Capital: {country.capital}</p>
        <p>Area: {country.area}</p>
        <h3>Languages</h3>
              {Object.values(country.languages).map((language, index) => (
                <li key={index}>{language}</li>
                ))}
        <img src={country.flags.png} alt="Country flag"/>
        <div>

        <h3>Weather in {country.capital}</h3>
        {weather?.main?.temp && (
        <p>Temperature: {weather.main.temp} Celsius</p>
        )}

        {weather?.main?.temp && (
          <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="Weather Icon"/>
        )}

        {weather?.main?.temp && (
        <p>Wind {weather.wind.speed} m/s</p>
        )}

        </div>
    </div>
  )
}

export default Country