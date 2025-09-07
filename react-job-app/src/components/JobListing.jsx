/* eslint-disable react/prop-types */
import { useState } from "react";
import { FaMapMarker } from "react-icons/fa";
import { Link } from "react-router-dom";

const JobListing = ({ job }) => {
    const [showFullDescription, setShowFullDescription] = useState(false);

    let description = job.description;
    if (!showFullDescription) {
        description = description.substring(0, 90) + '...';
    }

    return (
        <div className="job-listing">
            <div className="job-content">
                <div className="job-header">
                    <div className="job-type">{job.type}</div>
                    <h3>{job.title}</h3>
                </div>
                <div className="job-description">
                    {description}
                </div>
                <button className="showBtn" onClick={() => setShowFullDescription((prevState) => !prevState)}>
                    {showFullDescription ? 'Less info' : 'More info'}
                </button>
                <h3 className="job-salary">{job.salary} / Year</h3>
                <div className="job-divider"></div>
                <div className="job-footer">
                    <div className="job-location">
                        <FaMapMarker className="fa-map-icon"></FaMapMarker>
                        {job.location}
                    </div>
                    <Link className="link-styles" to={`/jobs/${job.id}`}>Read More</Link>
                </div>
            </div>
        </div>
    )
}

export default JobListing