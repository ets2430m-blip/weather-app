import { useState } from 'react'
import { useWeather } from './useWeather'

function App() {
  const [query, setQuery] = useState('')
  const { status, city, weather, search } = useWeather()

  const submit = () => {
    const name = query.trim()
    if (name !== '') search(name)
  }

  return (
    <div className="app">
      <h1>Погода</h1>

      <div className="search">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder="Введите город"
        />
        <button onClick={submit}>Найти</button>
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