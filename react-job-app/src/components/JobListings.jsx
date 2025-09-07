/* eslint-disable react/prop-types */
import { useState, useEffect } from 'react';
import JobListing from './JobListing';
import Spinner from './Spinner';

const JobListings = ({ isHome = false }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            const apiUrl = isHome ? '/api/jobs?_limit=3' : '/api/jobs';
            try {
                const res = await fetch(apiUrl);
                const data = await res.json();
                setJobs(data);
            } catch (error) {
                console.log('Error fectching data', error);
            } finally {
                setLoading(false);
            }
        }

        fetchJobs();
    }, []);


    return (
        <section className="browse-jobs-section">
            <div className="container-xl">
                <h2>{isHome ? 'Featured Jobs' : 'Browse Jobs'}</h2>
                {loading ? (
                    <Spinner loading={loading} />)
                    : (
                        <div className="job-grid">
                            {jobs.map((job) => (
                                <JobListing key={job.id} job={job} />
                            ))}
                        </div>
                    )}
            </div>
        </section>
    )
}

export default JobListings