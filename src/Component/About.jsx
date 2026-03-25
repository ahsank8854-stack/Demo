import React from "react";
import "./About.css";
// import aboutImg from "../assets/hero.jpg"; // same image use kar sakte ho

const About = () => {
  return (
    <div className="about">

      {/* Heading */}
      <section className="about-hero">
        <h1>About Our Store 🛍️</h1>
        <p>We provide the best products at the best prices</p>
      </section>

      {/* About Content */}
      <section className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            We are an online e-commerce platform offering high-quality products 
            like electronics, fashion, and accessories. Our goal is to deliver 
            the best shopping experience to our customers.
          </p>

          <h2>Why Choose Us?</h2>
          <ul>
            <li>✔ Best Quality Products</li>
            <li>✔ Affordable Prices</li>
            <li>✔ Fast Delivery</li>
            <li>✔ 24/7 Support</li>
          </ul>
        </div>

        <div className="about-image">
          <img src='https://images.unsplash.com/photo-1556742049-0cfed4f6a45d' alt="about" />
        </div>
      </section>

    </div>
  );
};

export default About;