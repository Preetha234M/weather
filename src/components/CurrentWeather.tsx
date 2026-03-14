import { WeatherData } from '../types/weatherTypes'
import '../styles/CurrentWeather.css'

interface CurrentWeatherProps {
  data: WeatherData
}

export default function CurrentWeather({ data }: CurrentWeatherProps) {
  const getWeatherIcon = (condition: string): string => {
    const lowerCondition = condition.toLowerCase()
    if (lowerCondition.includes('rain')) return '🌧️'
    if (lowerCondition.includes('cloud')) return '☁️'
    if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) return '☀️'
    if (lowerCondition.includes('snow')) return '❄️'
    if (lowerCondition.includes('thunder')) return '⛈️'
    return '🌤️'
  }

  return (
    <div className="current-weather-card">
      <div className="weather-header">
        <h2>{data.location}</h2>
        <p className="weather-condition">
          {getWeatherIcon(data.condition)} {data.condition}
        </p>
      </div>

      <div className="temperature-section">
        <div className="main-temperature">
          <span className="temperature">{Math.round(data.temperature)}°C</span>
          <span className="feels-like">Feels like {Math.round(data.feelsLike)}°C</span>
        </div>
      </div>

      <div className="weather-metrics">
        <div className="metric">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">{data.humidity}%</span>
        </div>
        <div className="metric">
          <span className="metric-label">Wind Speed</span>
          <span className="metric-value">{data.windSpeed} km/h</span>
        </div>
        <div className="metric">
          <span className="metric-label">UV Index</span>
          <span className="metric-value">{data.uvIndex}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Visibility</span>
          <span className="metric-value">{data.visibility} km</span>
        </div>
      </div>
    </div>
  )
}
