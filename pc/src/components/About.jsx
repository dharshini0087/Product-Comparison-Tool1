import React, { useState } from 'react';
import '../styles/About.css';

const About = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true); 
  };

  return (
    <div className="about">
      <header className="about-header">
        <h1>Product Comparison</h1>
        <p>Our expertise in helping you find the best products.</p>
      </header>
      <section className="services">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service">
            <img
              src="https://d1e4pidl3fu268.cloudfront.net/6e0f6fbc-6f54-4698-a974-cb13124a7928/ALevelProductAnalysisjpeg.crop_605x454_72,0.preview.jpg"
              alt="Service 1"
            />
            <h3>Full Product Analysis</h3>
            <p>
              We provide comprehensive analysis for a variety of products to help you make informed decisions.
            </p>
          </div>
          <div className="service">
            <img
              src="https://www.cloudways.com/blog/wp-content/uploads/Price-Comparison-Websites.jpg"
              alt="Service 2"
            />
            <h3>Price Comparison</h3>
            <p>
              Our tool allows you to compare prices from different retailers to ensure you get the best deal.
            </p>
          </div>
          <div className="service">
            <img
              src="https://archive.smashing.media/assets/344dbf88-fdf9-42bb-adb4-46f01eedd629/1038c819-0cc6-4949-9fad-a413222e3602/imaging-resource-comparison-2-800w-opt.png"
              alt="Service 3"
            />
            <h3>Feature Highlighting</h3>
            <p>
              Highlight key features of products to see what sets them apart and choose the right one for you.
            </p>
          </div>
          <div className="service">
            <img
              src="https://www.slideteam.net/media/catalog/product/cache/1280x720/4/_/4_product_comparison_by_user_ratings_slide01.jpg"
              alt="Service 4"
            />
            <h3>User Reviews</h3>
            <p>
              Read reviews from real users to gain insights into product performance and satisfaction.
            </p>
          </div>
          <div className="service">
            <img
              src="https://www.mdpi.com/applsci/applsci-13-02214/article_deploy/html/images/applsci-13-02214-g005.png"
              alt="Service 5"
            />
            <h3>Expert Recommendations</h3>
            <p>
              Get recommendations from experts to find the products that best meet your needs.
            </p>
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="cta-content">
          <h2>Work With Us</h2>
          {formSubmitted ? (
            <div className="success-message">
              <h3>Thank you!</h3>
              <p>Your message has been successfully submitted. We'll get back to you shortly.</p>
            </div>
          ) : (
            <form className="cta-form" onSubmit={handleSubmit}>
              <input type="text" placeholder="Name" required />
              <input type="email" placeholder="Email" required />
      
              <textarea placeholder="Message" required></textarea>
              <button type="submit">Submit</button>
            </form>
          )}
          <div className="cta-quote">
            <p>"Our commitment to quality and customer satisfaction is unparalleled."</p>
          </div>
        </div>
      </section>
      
  
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </nav>
      
    </div>
  );
};

export default About;
