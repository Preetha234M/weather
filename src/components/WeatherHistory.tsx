import { HistoricalDataPoint } from '../types/weatherTypes'
import '../styles/WeatherHistory.css'

interface WeatherHistoryProps {
  data: HistoricalDataPoint[]
}

export default function WeatherHistory({ data }: WeatherHistoryProps) {
  return (
    <div className="weather-history-card">
      <h3>Weather History</h3>
      {data.length > 0 ? (
        <div className="history-list">
          {data.map((record, index) => (
            <div key={index} className="history-item">
              <div className="history-date">{new Date(record.date).toLocaleDateString()}</div>
              <div className="history-condition">{record.condition}</div>
              <div className="history-temp">{Math.round(record.avgTemp)}°C</div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-data">No historical data available</p>
      )}
    </div>
  )
}
