import { Link } from 'react-router-dom';

const HomeCards = () => {
    return (
        <section className="developers-employers-section">
            <div className="container-xl">
                <div className="grid-container">
                    <div className="developer-box">
                        <h2>For Developers</h2>
                        <p>Browse our React jobs and start your career today</p>
                        <Link className="link-styles" to="/jobs">Browse Jobs</Link>
                    </div>
                    <div className="employer-box">
                        <h2>For Employers</h2>
                        <p>List your job to find the perfect developer for the role</p>
                        <Link className="link-styles" to="/add-job">Add Job</Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HomeCards