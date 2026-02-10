import GeoCord from "../components/GeoCord"
import SearchForm from "../components/SearchForm"

export default function HomePage() {
    return (
        <>
        <GeoCord />
    
        <div className="container">
            <h1 className="title">🌤 Weather App</h1>
            <SearchForm />
        </div>
        </>
    )
}
