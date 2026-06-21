import React, { useState } from 'react';
import '../assets/styles/contact.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import GoogleMap from './googlemap';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' && !/^\d{0,10}$/.test(value)) return;
    setFormData({ ...formData, [name]: value });
  };

  const handleContact = (e) => {
    e.preventDefault();
    const { name, email, phone, subject, message } = formData;

    if (phone.length !== 10) {
      toast.error('Phone number must be exactly 10 digits.');
      return;
    }

    const whatsappNumber = '919526652240'; // Enter your WhatsApp number here
    const text = `*Contact Inquiry*\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    toast.success('Redirecting to WhatsApp...');
    window.open(whatsappURL, '_blank');

    // Reset form
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <ToastContainer position="top-center" autoClose={3000} />
        <div className="contact-form">
          <h2>Contact Us</h2>
          <p>
            Are you interested in finding out how Sthapathi residential and commercial construction company Builders can make your project a success?
            For more information, please contact us.
          </p>
          <form onSubmit={handleContact}>
            <div className="input-row">
              <input
                type="text"
                name="name"
                placeholder="Name*"
                onChange={handleChange}
                value={formData.name}
                required
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone*"
                onChange={handleChange}
                value={formData.phone}
                required
              />
            </div>
            <div className="input-row">
              <input
                type="email"
                name="email"
                placeholder="Email*"
                onChange={handleChange}
                value={formData.email}
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                onChange={handleChange}
                value={formData.subject}
              />
            </div>
            <textarea
              name="message"
              placeholder="Message*"
              onChange={handleChange}
              value={formData.message}
              rows="5"
              required
            ></textarea>
            <br />
            <button className="submit-btn" type="submit">SEND</button>
          </form>
        </div>

        <div className="contact-info">
          <h2>Information</h2>
          <div className="info-box">
            <p><FaMapMarkerAlt /> Kanhangad, Kasaragod</p>
            <p><FaPhone /> CALL US: (+91) 9626652240</p>
            <p><FaEnvelope /> EMAIL: sthapathiconstraction@gmail.com</p>
            <div className="map-placeholder">
              <GoogleMap />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
