import { apiClient } from "./apiClient"
import type { IWeatherResponse } from "../types"

const API_KEY = import.meta.env.VITE_WEATHER_KEY

class WeatherApi {
    async getWeatherByCity(city: string): Promise<IWeatherResponse> {
        return apiClient.get<IWeatherResponse>("/data/2.5/weather", {
            q: city,
            units: "metric",
            appid: API_KEY,
            lang: "ru",
        })
    }

    getWeatherByCord(lat: number, lon:number){
        return apiClient.get<IWeatherResponse>("/data/2.5/weather", {
            lat,
            lon,
            units: "metric",
            appid: API_KEY,
            lang: "ru",
        })
    }
}

export const weatherApi = new WeatherApi()
