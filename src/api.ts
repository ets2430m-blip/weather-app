import type { City, Weather } from './types'

export const findCity = async (name: string): Promise<City | null> => {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=ru`
  const response = await fetch(url)
  if (!response.ok) throw new Error('Ошибка сервера')

  const data = await response.json()
  if (!data.results || data.results.length === 0) return null

  const { name: cityName, country, latitude, longitude } = data.results[0]
  return { name: cityName, country, latitude, longitude }
}

export const getWeather = async (city: City): Promise<Weather> => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,wind_speed_10m`
  const response = await fetch(url)
  if (!response.ok) throw new Error('Ошибка сервера')

  const data = await response.json()
  return {
    temperature: data.current.temperature_2m,
    wind: data.current.wind_speed_10m
  }
}