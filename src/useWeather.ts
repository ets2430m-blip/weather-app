import { useState, useRef } from 'react'
import { findCity, getWeather } from './api'
import type { City, Weather, Status } from './types'

export function useWeather() {
  const [status, setStatus] = useState<Status>('idle')
  const [city, setCity] = useState<City | null>(null)
  const [weather, setWeather] = useState<Weather | null>(null)

  // номер последнего запроса: ответы от старых запросов игнорируем
  const lastRequest = useRef(0)

  const search = async (name: string) => {
    const requestId = ++lastRequest.current
    setStatus('loading')

    try {
      const found = await findCity(name)
      if (requestId !== lastRequest.current) return

      if (found === null) {
        setStatus('notfound')
        return
      }

      const result = await getWeather(found)
      if (requestId !== lastRequest.current) return

      setCity(found)
      setWeather(result)
      setStatus('success')
    } catch {
      if (requestId === lastRequest.current) setStatus('error')
    }
  }

  return { status, city, weather, search }
}