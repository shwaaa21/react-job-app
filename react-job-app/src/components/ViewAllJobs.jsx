import { Link } from 'react-router-dom';

const ViewAllJobs = () => {
    return (
        <section className="view-all-jobs">
            <Link className="link-styles" to="/jobs">View All Jobs</Link>
        </section>
    )
}

export default ViewAllJobs