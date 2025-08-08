import React from 'react';
import './Careers.css';

const jobListings = [
  {
    title: 'Frontend Developer',
    location: 'Gurgaon / Remote',
    type: 'Full Time',
    description: 'Build fast and scalable user interfaces using React.js.',
  },
  {
    title: 'Backend Engineer',
    location: 'Gurgaon / Remote',
    type: 'Full Time',
    description: 'Develop APIs and work with databases and cloud infrastructure.',
  },
  {
    title: 'Customer Support Executive',
    location: 'Remote',
    type: 'Part Time',
    description: 'Assist customers via chat, email, and calls to resolve their issues.',
  },
];

const Careers = () => {
  return (
    <div className="careers-container">
      <h2>Careers at Snapdeal Clone</h2>
      <p className="intro">
        Join our mission to redefine online shopping in India. We are building a fast, secure, and reliable shopping platform that empowers millions.
      </p>

      <h3>Current Openings</h3>
      <div className="job-listings">
        {jobListings.map((job, index) => (
          <div key={index} className="job-card">
            <h4>{job.title}</h4>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Type:</strong> {job.type}</p>
            <p>{job.description}</p>
            <a
              href={`mailto:hr@snapdeal-clone.com?subject=Application for ${encodeURIComponent(job.title)}`}
              className="apply-btn"
            >
              Apply Now
            </a>
          </div>
        ))}
      </div>

      <p className="note">
        Don’t see the right role? Send your resume to <a href="mailto:hr@snapdeal-clone.com">hr@snapdeal-clone.com</a>.
      </p>
    </div>
  );
};

export default Careers;
