export interface WeatherData {
  location: string
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  feelsLike: number
  uvIndex: number
  visibility: number
  pressure: number
}

export interface HistoricalDataPoint {
  date: string
  avgTemp: number
  condition: string
}

export interface SearchResult {
  location: string
  coordinates: {
    lat: number
    lon: number
  }
}
