import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function SearchForm() {
    const [city, setCity] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!city.trim()) return
        navigate(`/weather/${city}`)
    }

    return (
        <form onSubmit={handleSubmit} className="search-form">
            <input
                className="search-input"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Введите город..."
            />
            <button className="btn">Поиск</button>
        </form>
    )
}
