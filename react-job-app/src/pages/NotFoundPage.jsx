import { Link } from 'react-router-dom'
import { FaExclamationTriangle } from 'react-icons/fa'

const NotFoundPage = () => {
    return (
        <section className="error-page">
            <FaExclamationTriangle className="icon-warning"></FaExclamationTriangle>
            <h1>404 Not Found</h1>
            <p>This page does not exist</p>
            <Link to="/" className="back-link">Go Back</Link>
        </section>
    )
}

export default NotFoundPage