import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact">

      {/* Heading */}
      <section className="contact-hero">
        <h1>Contact Us 📞</h1>
        <p>We’d love to hear from you!</p>
      </section>

      {/* Contact Form */}
      <section className="contact-container">
        
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Email: support@myshop.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Address: Jodhpur, Rajasthan</p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>

      </section>

    </div>
  );
};

export default Contact;