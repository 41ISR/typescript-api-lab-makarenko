import { useNavigate } from "react-router-dom"

interface ErrorMessageProps {
    message: string
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
    const navigate = useNavigate()

    return (
        <div className="error-container">
            <p className="error-text">{message}</p>
            <button className="btn back-btn-error" onClick={() => navigate("/")}>
                ← Назад
            </button>
        </div>
    )
}
