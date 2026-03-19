import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import './FeedbackForm.css';

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    user_name: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [statusType, setStatusType] = useState(''); // 'success' or 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { user_name, phone, message } = formData;
    
    // Validation
    if (!user_name || !phone || !message) {
      setStatusType('error');
      setStatusMsg('All fields are required.');
      return;
    }
    
    // Phone validation exactly 10 digits
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      setStatusType('error');
      setStatusMsg('Phone number must be exactly 10 digits.');
      return;
    }

    setLoading(true);
    setStatusMsg('');

    emailjs.send(
      "service_80l6qfi",
      "template_q3pqufb",
      {
        user_name: user_name,
        phone: phone,
        message: message
      },
      "7azkZhye9IOYpmoco"
    )
    .then((response) => {
      setLoading(false);
      setStatusType('success');
      setStatusMsg('Thank you for your feedback!');
      setFormData({ user_name: '', phone: '', message: '' });
    })
    .catch((error) => {
      setLoading(false);
      setStatusType('error');
      setStatusMsg('Failed to send feedback. Please try again later.');
    });
  };

  return (
    <div className="feedback-container">
      <div className="feedback-card fade-in">
        <div className="feedback-header">
          <h1>Olir Super Speciality Hospital</h1>
          <p>Where care meets patient experience</p>
        </div>

        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="form-group">
            <label htmlFor="user_name">Full Name</label>
            <input 
              type="text" 
              id="user_name"
              name="user_name" 
              value={formData.user_name} 
              onChange={handleChange} 
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input 
              type="tel" 
              id="phone"
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              placeholder="10-digit mobile number"
              required
              maxLength="10"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Feedback</label>
            <textarea 
              id="message"
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              placeholder="Share your experience with us..."
              rows="4"
              required
            ></textarea>
          </div>

          {statusMsg && (
            <div className={`status-message ${statusType}`}>
              {statusMsg}
            </div>
          )}

          <button 
            type="submit" 
            className="submit-btn" 
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Submit Feedback'}
          </button>
        </form>

        <div className="feedback-footer">
          <p>Velachery, Chennai</p>
          <p>+91 94080 80909</p>
          <p>contactus@olirhospital.com</p>
        </div>
      </div>
    </div>
  );
};

export default FeedbackForm;
