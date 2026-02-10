import { createBrowserRouter } from "react-router-dom"
import HomePage from "../pages/HomePage"
import WeatherPage from "../pages/WeatherPage"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />
    },
    {
        path: "/weather/:city",
        element: <WeatherPage />
    },
])
