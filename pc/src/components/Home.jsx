import React from 'react';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <header className="banner">
        <div className="banner-content">
          <h1>Compare Products Effortlessly</h1>
          <h2>Finding the best products made easy with our intuitive comparison tool</h2>
          <button className="cta-button">Start Comparing</button>
        </div>
      </header>
      <section className="features">
        <div className="feature">
          
          <h3>No High Payments</h3>
        </div>
        <div className="feature">
        
          <h3>Satisfaction Guarantee</h3>
        </div>
        <div className="feature">
          
          <h3>24/7 Customer Support</h3>
        </div>
        <div className="feature">
          
          <h3>Best Price Comparison</h3>
        </div>
      </section>
      <section className="contact">
        <p> Contact us </p>
      </section>
    </div>
  );
};

export default Home;
