import { WeatherData } from '../types/weatherTypes'
import '../styles/WeatherDetails.css'

interface WeatherDetailsProps {
  data: WeatherData
}

export default function WeatherDetails({ data }: WeatherDetailsProps) {
  const details = [
    { label: 'Temperature', value: `${Math.round(data.temperature)}°C`, icon: '🌡️' },
    { label: 'Feels Like', value: `${Math.round(data.feelsLike)}°C`, icon: '❄️' },
    { label: 'Humidity', value: `${data.humidity}%`, icon: '💧' },
    { label: 'Wind Speed', value: `${data.windSpeed} km/h`, icon: '💨' },
    { label: 'Pressure', value: `${data.pressure} mb`, icon: '🔽' },
    { label: 'UV Index', value: `${data.uvIndex}`, icon: '☀️' },
    { label: 'Visibility', value: `${data.visibility} km`, icon: '👁️' },
    { label: 'Condition', value: data.condition, icon: '🌤️' },
  ]

  return (
    <div className="weather-details-card">
      <h3>Detailed Weather Information</h3>
      <div className="details-grid">
        {details.map((detail, index) => (
          <div key={index} className="detail-item">
            <div className="detail-header">
              <span className="detail-icon">{detail.icon}</span>
              <span className="detail-label">{detail.label}</span>
            </div>
            <div className="detail-value">{detail.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
