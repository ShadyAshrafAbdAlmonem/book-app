import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import './ContactUs.css';

const ContactUs = () => {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm({
    mode: 'onChange', // validate while typing
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  // ---- Validation rules directly on register ----
  const nameRegister = register('name', {
    required: 'Name is required',
  });

  const emailRegister = register('email', {
    required: 'Email is required',
    pattern: {
      value: /\S+@\S+\.\S+/,
      message: 'Email is invalid',
    },
  });

  const subjectRegister = register('subject', {
    required: 'Subject is required',
  });

  const messageRegister = register('message', {
    required: 'Message is required',
  });

  // ---- Submit handler ----
  const onSubmit = async (data) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Form submitted:', data);
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset(); // clear the form
  };

  const handleBack = () => navigate(-1);
  const startNewMessage = () => setIsSubmitted(false);

  return (
    <div className="contact-us-container page-container">
      <div className="contact-us-card">
        <button className="back-button" onClick={handleBack}>
          Back
        </button>

        <div className="contact-us-header">
          <h1>Contact Us</h1>
          <p>
            We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </div>

        <div className="contact-content">
          {/* ---------- Contact info (unchanged) ---------- */}
          <div className="contact-info">
            <div className="contact-info-item">
              <div className="contact-icon">Location</div>
              <div className="contact-details">
                <h3>Our Address</h3>
                <p>123 Book Street</p>
                <p>Reading City, RC 12345</p>
                <p>United States</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">Phone</div>
              <div className="contact-details">
                <h3>Contact Info</h3>
                <p>Phone: (123) 456-7890</p>
                <p>Email: info@bookstore.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">Clock</div>
              <div className="contact-details">
                <h3>Business Hours</h3>
                <p>Monday - Friday: 9am - 5pm</p>
                <p>Saturday: 10am - 4pm</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* ---------- Form ---------- */}
          <div className="contact-form-container">
            {isSubmitted ? (
              <div className="success-message">
                <div className="success-icon">Checkmark</div>
                <h2>Thank You!</h2>
                <p>
                  Your message has been sent successfully. We'll get back to
                  you soon.
                </p>
                <button className="new-message-btn" onClick={startNewMessage}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
                {/* Name */}
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    {...nameRegister}
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && (
                    <div className="error-message">
                      {errors.name.message}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    {...emailRegister}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && (
                    <div className="error-message">
                      {errors.email.message}
                    </div>
                  )}
                </div>

                {/* Subject */}
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    {...subjectRegister}
                    className={errors.subject ? 'error' : ''}
                  />
                  {errors.subject && (
                    <div className="error-message">
                      {errors.subject.message}
                    </div>
                  )}
                </div>

                {/* Message */}
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    {...messageRegister}
                    className={errors.message ? 'error' : ''}
                  />
                  {errors.message && (
                    <div className="error-message">
                      {errors.message.message}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting || !isDirty || !isValid}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ---------- Map placeholder (unchanged) ---------- */}
        <div className="map-container">
          <h2>Find Us</h2>
          <div className="map-placeholder">
            <div className="map-image">
              <p>Map would be displayed here</p>
              <p>123 Book Street, Reading City</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;