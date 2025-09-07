import { useParams, useLoaderData, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaMapMarker } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const JobPage = ({ deleteJob }) => {
    const { id } = useParams();
    const job = useLoaderData();

    const navigate = useNavigate();

    const onDeleteClick = (jobId) => {
        const confirm = window.confirm('Are you sure you want to delete this job?');

        if (!confirm) return;

        deleteJob(jobId);

        navigate('/jobs');
    }
    // const [job, setJob] = useState(null);
    // const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     const fetchJob = async () => {
    //         try {
    //             const res = await fetch(`/api/jobs/${id}`);
    //             const data = await res.json();
    //             setJob(data);
    //         } catch (error) {
    //             console.log('Error fectching data', error);
    //         } finally {
    //             setLoading(false);
    //         } 
    //     }

    //     fetchJob();
    // }, []);

    return (
        <>
            <section className="job-container" >
                <Link to="/jobs" className="job-back-link">
                    <FaArrowLeft className="back-link-icon"></FaArrowLeft>Back to Job Listings
                </Link>
            </section >
            <section className="jobsection-section">
                <div className="job-container">
                    <div className="job-content-grid">
                        <main className="jobsection-details">
                            <div className="jobsection-header">
                                <div className="jobsection-type">{job.type}</div>
                                <h1>{job.title}</h1>
                                <div className="jobsection-location">
                                    <FaMapMarker className="fa-map-icon"></FaMapMarker>
                                    <p>{job.location}</p>
                                </div>
                            </div>

                            <div className="jobsection-description">
                                <h3>Job Description</h3>
                                <p>
                                    {job.description}
                                </p>

                                <h3>Salary</h3>
                                <p>{job.salary} / Year</p>
                            </div>
                        </main>

                        <aside className="job-sidebar">
                            <div className="job-company-info">
                                <h3>Company Info</h3>
                                <h2>{job.company.name}</h2>
                                <p>
                                    {job.company.description}
                                </p>
                                <hr />
                                <h3>Contact Email:</h3>
                                <p className="job-contact-info">{job.company.contactEmail}</p>
                                <h3>Contact Phone:</h3>
                                <p className="job-contact-info">{job.company.contactPhone}</p>
                            </div>

                            <div className="job-manage-job">
                                <h3>Manage Job</h3>
                                <Link to={`/jobs/${job.id}/edit`} className="job-btn-edit">Edit Job</Link>
                                <button className="job-btn-delete" onClick={() => onDeleteClick(job.id)}>Delete Job</button>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </>
    )
}

const jobLoader = async ({ params }) => {
    const res = await fetch(`/api/jobs/${params.id}`);
    const data = await res.json();
    return data;
}

export { JobPage as default, jobLoader }