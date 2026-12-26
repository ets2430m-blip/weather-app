import { useState } from 'react'
import { findCity, getWeather } from './api'
import type { City, Weather, Status } from './types'

function App() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [city, setCity] = useState<City | null>(null)
  const [weather, setWeather] = useState<Weather | null>(null)

  const search = async () => {
    const name = query.trim()
    if (name === '') return

    setStatus('loading')

    try {
      const found = await findCity(name)

      if (found === null) {
        setStatus('notfound')
        return
      }

      const result = await getWeather(found)
      setCity(found)
      setWeather(result)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="app">
      <h1>Погода</h1>

      <div className="search">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && search()}
          placeholder="Введите город"
        />
        <button onClick={search}>Найти</button>
      </div>

      {status === 'idle' && <p>Введите город и нажмите «Найти»</p>}
      {status === 'loading' && <p>Загрузка...</p>}
      {status === 'error' && <p>Не удалось загрузить данные</p>}
      {status === 'notfound' && <p>Город не найден</p>}

      {status === 'success' && city && weather && (
        <div className="card">
          <h2>{city.name}, {city.country}</h2>
          <p className="temp">{Math.round(weather.temperature)}°C</p>
          <p>Ветер: {weather.wind} км/ч</p>
        </div>
      )}
    </div>
  )
}

export default App