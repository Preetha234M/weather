import { useState, useEffect } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import WeatherHistory from './components/WeatherHistory'
import WeatherDetails from './components/WeatherDetails'
import { WeatherData, HistoricalDataPoint } from './types/weatherTypes'

function App() {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null)
  const [weatherHistory, setWeatherHistory] = useState<HistoricalDataPoint[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [currentLocation, setCurrentLocation] = useState<string>('London')
  const [activeTab, setActiveTab] = useState<'current' | 'history' | 'details'>('current')

  useEffect(() => {
    const fetchWeatherData = async () => {
      setLoading(true)
      setError('')
      try {
        // TODO: Replace with actual API calls once API key is configured
        // For now, using mock data
        const mockWeather: WeatherData = {
          location: currentLocation,
          temperature: 15,
          condition: 'Partly Cloudy',
          humidity: 65,
          windSpeed: 10,
          feelsLike: 13,
          uvIndex: 3,
          visibility: 10,
          pressure: 1013
        }
        setCurrentWeather(mockWeather)
        
        // Mock historical data
        const mockHistory: HistoricalDataPoint[] = [
          { date: new Date().toISOString().split('T')[0], avgTemp: 14, condition: 'Cloudy' },
          { date: new Date(Date.now() - 86400000).toISOString().split('T')[0], avgTemp: 12, condition: 'Rainy' }
        ]
        setWeatherHistory(mockHistory)
      } catch (err) {
        setError('Failed to fetch weather data. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchWeatherData()
  }, [currentLocation])

  const handleSearch = (location: string) => {
    setCurrentLocation(location)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌤️ Weather Application</h1>
        <p>Get accurate weather information for any location</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} />

        {error && <div className="error-message">{error}</div>}
        {loading && <div className="loading-spinner">Loading...</div>}

        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'current' ? 'active' : ''}`}
            onClick={() => setActiveTab('current')}
          >
            Current Weather
          </button>
          <button
            className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            History
          </button>
          <button
            className={`tab-button ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            Details
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'current' && currentWeather && (
            <CurrentWeather data={currentWeather} />
          )}
          {activeTab === 'history' && (
            <WeatherHistory data={weatherHistory} />
          )}
          {activeTab === 'details' && currentWeather && (
            <WeatherDetails data={currentWeather} />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Weather data provided by API integration | © 2026</p>
      </footer>
    </div>
  )
}

export default App
