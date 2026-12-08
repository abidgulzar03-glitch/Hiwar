import { useState } from "react";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been submitted!");
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <span className="contact-label">GET IN TOUCH</span>
          <h1>We'd love to hear from you.</h1>
          <p>
            Have a question, suggestion, or feedback? Send us a message. We're
            always happy to help.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>Reach out to us through any of the following channels.</p>

            <div className="contact-info__item">
              <span>
                <Mail size={20} />
              </span>
              <div>
                <h3>Email</h3>
                <p>hello@example.com</p>
              </div>
            </div>

            <div className="contact-info__item">
              <span>
                <Phone size={20} />
              </span>
              <div>
                <h3>Phone</h3>
                <p>+91 00000 00000</p>
              </div>
            </div>

            <div className="contact-info__item">
              <span>
                <MapPin size={20} />
              </span>
              <div>
                <h3>Location</h3>
                <p>Your City, India</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send us a message</h2>

            <div className="contact-form__group">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Enter subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <Send size={17} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
