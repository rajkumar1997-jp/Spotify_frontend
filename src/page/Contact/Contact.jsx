import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’re here to help you enjoy music without limits</p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have questions, feedback, or suggestions?  
            Reach out to us anytime — we’d love to hear from you.
          </p>

          <div className="info-box">
            <span>📧</span>
            <div>
              <h4>Email</h4>
              <p>support@spotifyclone.com</p>
            </div>
          </div>

          <div className="info-box">
            <span>📞</span>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-box">
            <span>📍</span>
            <div>
              <h4>Location</h4>
              <p>Chennai, Tamil Nadu, India</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
