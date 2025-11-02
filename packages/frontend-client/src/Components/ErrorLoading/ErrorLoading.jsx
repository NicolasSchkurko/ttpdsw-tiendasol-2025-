import './ErrorLoading.css';
export default function ErrorLoading({errorMessage}) {
    return (
        <div className="error-container">
            <h2>{errorMessage}</h2>
            <img 
                src="/images/RobotDescompuesto.png" 
                alt="Error Loading"
                className="error-image"
            />
        </div>
    )
}