import { useState } from 'react';
import {
  Mail,
  MessageSquare,
  Send,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only.
    alert('Thank you for reaching out! Your message has been recorded in this demo.');

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <span className="contact-eyebrow">GET IN TOUCH</span>
        <h1>Let's start a <span>conversation.</span></h1>
        <p>
          Have a question, suggestion, or idea? We'd love to hear from you.
          Reach out and let's make something happen.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-info">
          <span className="contact-label">CONTACT INFORMATION</span>
          <h2>We're here to help.</h2>
          <p>
            Whether you're exploring AI tools, reporting an issue,
            or interested in collaborating, feel free to contact us.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="contact-icon"><Mail size={21} /></div>
              <div>
                <h3>Email Us</h3>
                <p>For general questions and inquiries</p>
                <span>Coming soon</span>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon"><MessageSquare size={21} /></div>
              <div>
                <h3>General Inquiries</h3>
                <p>Questions, feedback, and suggestions</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon"><Clock size={21} /></div>
              <div>
                <h3>Response Time</h3>
                <p>We aim to respond as soon as possible.</p>
              </div>
            </div>
          </div>

          <div className="contact-socials">
            <span>FOLLOW ALONG</span>
           
          </div>
        </div>

        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span>WRITE TO US</span>
            <h2>Send us a message.</h2>
            <p>Fill in the details below and tell us what's on your mind.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell us more..."
                value={formData.message}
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
    </div>
  );
}

export default Contact;