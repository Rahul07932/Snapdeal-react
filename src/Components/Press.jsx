import React from 'react';
import './Press.css';

const pressReleases = [
  {
    title: 'Snapdeal Announces Expansion into Tier-2 Cities',
    date: 'August 1, 2025',
    summary: 'Snapdeal Clone strengthens its logistics and product lineup to focus on value-conscious buyers in emerging cities.',
    link: '#',
  },
  {
    title: 'Funding Boost: Snapdeal Clone Raises $50M',
    date: 'July 15, 2025',
    summary: 'In its latest funding round, the company raises $50M to scale up infrastructure and grow its private label offerings.',
    link: '#',
  },
  {
    title: 'Snapdeal Clone Launches New “Mega Monsoon Sale”',
    date: 'June 10, 2025',
    summary: 'Biggest seasonal discounts introduced with new fashion and electronics deals available exclusively via mobile app.',
    link: '#',
  },
];

const Press = () => {
  return (
    <div className="press-container">
      <h2>Press & Media</h2>
      <p className="intro">
        Stay up to date with the latest announcements, media coverage, and company milestones from Snapdeal Clone.
      </p>

      <div className="press-list">
        {pressReleases.map((release, index) => (
          <div key={index} className="press-item">
            <h3>{release.title}</h3>
            <p className="date">{release.date}</p>
            <p>{release.summary}</p>
            <a href={release.link} className="read-more">Read more</a>
          </div>
        ))}
      </div>

      <div className="media-contact">
        <h4>Media Contact</h4>
        <p>Email: <a href="mailto:press@snapdeal-clone.com">press@snapdeal-clone.com</a></p>
        <p>Phone: +91 98765 43210</p>
        <p>Address: Snapdeal Clone HQ, Gurgaon, India</p>
      </div>
    </div>
  );
};

export default Press;
