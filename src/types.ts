export type City = {
  name: string
  country: string
  latitude: number
  longitude: number
}

export type Weather = {
  temperature: number
  wind: number
}

export type Status = 'idle' | 'loading' | 'error' | 'notfound' | 'success'