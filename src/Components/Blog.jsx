import React from 'react';
import './Blog.css';

const blogPosts = [
  {
    title: 'Top 10 Budget Smartphones in 2025',
    date: 'August 3, 2025',
    image: 'https://via.placeholder.com/300x180?text=Smartphones',
    summary: 'Discover the best value-for-money smartphones to buy this year under ₹15,000.',
    link: '#',
  },
  {
    title: 'Snapdeal Clone Mega Monsoon Sale Highlights',
    date: 'July 20, 2025',
    image: 'https://via.placeholder.com/300x180?text=Sale',
    summary: 'Catch up on the best deals and most popular items during our monsoon mega sale.',
    link: '#',
  },
  {
    title: 'How to Choose the Right Laptop for Work & Play',
    date: 'July 5, 2025',
    image: 'https://via.placeholder.com/300x180?text=Laptop+Guide',
    summary: 'A complete guide to selecting the best laptop based on your needs, budget, and features.',
    link: '#',
  },
];

const Blog = () => {
  return (
    <div className="blog-container">
      <h2>Snapdeal Blog</h2>
      <p className="intro">Stay informed with tips, news, and product insights from the Snapdeal Clone team.</p>

      <div className="blog-list">
        {blogPosts.map((post, index) => (
          <div className="blog-card" key={index}>
            <img src={post.image} alt={post.title} />
            <div className="blog-content">
              <h3>{post.title}</h3>
              <p className="blog-date">{post.date}</p>
              <p>{post.summary}</p>
              <a href={post.link} className="read-more">Read More</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
