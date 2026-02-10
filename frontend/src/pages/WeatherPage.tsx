import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { weatherApi } from "../api/weatherApi"
import ErrorMessage from "../components/ErrorMessage"
import type { IWeatherResponse } from "../types"
import Loader from "../components/Loader"

export default function WeatherPage() {
    const { city } = useParams()
    const navigate = useNavigate()

    const [weather, setWeather] = useState<IWeatherResponse | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        if (!city) return

        const fetchWeather = async () => {
            try {
                setLoading(true)
                const data = await weatherApi.getWeatherByCity(city)
                setWeather(data)
            } catch (err) {
                if (err instanceof Error) {
                    if (err.message.includes("404")) setError("Город не найден")
                    else if (err.message.includes("Network")) setError("Ошибка сети")
                    else setError("Произошла неизвестная ошибка")
                } else {
                    setError("Произошла неизвестная ошибка")
                }
            } finally {
                setLoading(false)
            }
        }

        fetchWeather()
    }, [city])

    if (loading) return <Loader />


    if (error) return <ErrorMessage message={error} />
    if (!weather) return null // если данных ещё нет — просто пусто

    const iconCode = weather.weather[0].icon
    const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`
    const isDay = iconCode.endsWith("d")
    const bgStyle = {
        background: isDay
            ? "linear-gradient(120deg, #74ebd5, #9face6)" // день
            : "linear-gradient(120deg, #2c3e50, #4ca1af)", // ночь
        minHeight: "100vh",
        padding: "60px 20px",
    }

    return (
        <div style={bgStyle}>
            <div className="container">
                <button className="btn back-btn" onClick={() => navigate("/")}>
                    ← Назад
                </button>

                <div className="weather-card">
                    <h1 className="title">{weather.name}</h1>

                    <img src={iconUrl} alt={weather.weather[0].description} />

                    <div className="temp">{Math.round(weather.main.temp)} °C</div>
                    <p>{weather.weather[0].description}</p>

                    <div className="info">
                        <p>💨 Ветер: {weather.wind.speed} м/с</p>
                        <p>💧 Влажность: {weather.main.humidity}%</p>
                        <p>🌅 Давление: {weather.main.pressure} гПа</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
