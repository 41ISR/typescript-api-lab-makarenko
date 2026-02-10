export interface IWeatherResponse {
    name: string
    main: {
        temp: number
        humidity: number
        pressure: number
    }
    wind: {
        speed: number
    }
    weather: {
        main: string
        description: string
        icon: string
    }[]
}
