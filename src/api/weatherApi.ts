import axios from 'axios'
import { WeatherData, HistoricalDataPoint } from '../types/weatherTypes'

// Replace with your actual API key
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'YOUR_API_KEY_HERE'
const BASE_URL = 'https://api.weatherapi.com/v1'

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

/* ================= CURRENT WEATHER (BY CITY) ================= */
export const getCurrentWeather = async (location: string): Promise<WeatherData> => {
  if (!location) {
    throw Error('Location is required')
  }

  try {
    const response = await apiClient.get('/current.json', {
      params: {
        key: API_KEY,
        q: location, // ex: "Bangalore,IN"
        aqi: 'yes',
      },
    })

    const data = response.data

    return {
      location: `${data.location.name}, ${data.location.country}`,
      temperature: data.current.temp_c,
      condition: data.current.condition.text,
      humidity: data.current.humidity,
      windSpeed: data.current.wind_kph,
      feelsLike: data.current.feelslike_c,
      uvIndex: data.current.uv,
      visibility: data.current.vis_km,
      pressure: data.current.pressure_mb,
    }
  } catch (error: any) {
    console.error('Error fetching current weather:', error.response?.data || error)
    throw Error('Failed to fetch weather data')
  }
}

/* ================= CURRENT WEATHER (BY COORDINATES) ⭐ BEST ================= */
export const getCurrentWeatherByCoords = async (
  lat: number,
  lon: number
): Promise<WeatherData> => {
  try {
    const response = await apiClient.get('/current.json', {
      params: {
        key: API_KEY,
        q: `${lat},${lon}`,
        aqi: 'yes',
      },
    })

    const data = response.data

    return {
      location: `${data.location.name}, ${data.location.country}`,
      temperature: data.current.temp_c,
      condition: data.current.condition.text,
      humidity: data.current.humidity,
      windSpeed: data.current.wind_kph,
      feelsLike: data.current.feelslike_c,
      uvIndex: data.current.uv,
      visibility: data.current.vis_km,
      pressure: data.current.pressure_mb,
    }
  } catch (error) {
    console.error('Error fetching weather by coords:', error)
    throw Error('Failed to fetch weather data')
  }
}

/* ================= WEATHER HISTORY ================= */
export const getWeatherHistory = async (
  location: string,
  days: number = 7
): Promise<HistoricalDataPoint[]> => {
  try {
    const response = await apiClient.get('/history.json', {
      params: {
        key: API_KEY,
        q: location,
        days: days,
      },
    })

    return response.data.forecast.forecastday.map((day: any) => ({
      date: day.date,
      avgTemp: day.day.avg_temp_c,
      condition: day.day.condition.text,
    }))
  } catch (error) {
    console.error('Error fetching weather history:', error)
    throw Error('Failed to fetch weather history')
  }
}

/* ================= SEARCH LOCATION ================= */
export const searchLocation = async (query: string) => {
  try {
    const response = await apiClient.get('/search.json', {
      params: {
        key: API_KEY,
        q: query,
      },
    })
    return response.data
  } catch (error) {
    console.error('Error searching location:', error)
    throw Error('Failed to search location')
  }
}

/* ================= ADVANCED DATA ================= */
export const getAdvancedWeatherData = async (location: string) => {
  try {
    const response = await apiClient.get('/current.json', {
      params: {
        key: API_KEY,
        q: location,
        aqi: 'yes',
      },
    })
    return response.data
  } catch (error) {
    console.error('Error fetching advanced weather data:', error)
    throw Error('Failed to fetch advanced weather data')
  }
}
