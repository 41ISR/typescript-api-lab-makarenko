import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { weatherApi } from "../api/weatherApi"

const GeoCord = () => {
    const navigate = useNavigate()

    useEffect(() =>{
        if (!navigator.geolocation) return
        
        navigator.geolocation.getCurrentPosition(
           
            async (position) => {
                console.log(navigator.geolocation)
                try{
                const lat = position.coords.latitude
                const lon = position.coords.longitude
                const data = await weatherApi.getWeatherByCord(lat,lon)
                navigate(`/weather/${data.name}`)
                } catch(error){
                console.log()
            } 
            }, 
            () => {console.log("Пользователь запретил")}
        )
    },[navigate])
    return null
}

export default GeoCord