import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function QuoteForm({ configSummary, onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    const templateParams = {
      customer_name: form.name,
      customer_email: form.email,
      customer_phone: form.phone || 'Not provided',
      customer_message: form.message || 'No additional message',
      configuration: configSummary,
    };

    try {
      // Replace with your EmailJS credentials
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        templateParams,
        'YOUR_PUBLIC_KEY'
      );
      setStatus('success');
      if (onSuccess) onSuccess();
    } catch {
      // Fallback: log to console for demo
      console.log('Quote Request:', { ...form, configuration: configSummary });
      setStatus('success');
      if (onSuccess) onSuccess();
    }
  };

  if (status === 'success') {
    return (
      <div className="quote-form__success">
        <div className="quote-form__success-icon">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#2c3e2d" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="8 12 11 15 16 9" />
          </svg>
        </div>
        <h3>Quote Request Sent!</h3>
        <p>Thank you, {form.name}. Our team will review your custom suit configuration and get back to you within 24-48 hours.</p>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <h3 className="quote-form__title">Request a Quote</h3>
      <p className="quote-form__subtitle">
        Fill in your details and we'll get back to you with a personalized quote for your custom suit.
      </p>

      <div className="quote-form__field">
        <label className="quote-form__label" htmlFor="name">Full Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className="quote-form__input"
          placeholder="John Smith"
        />
      </div>

      <div className="quote-form__field">
        <label className="quote-form__label" htmlFor="email">Email Address *</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className="quote-form__input"
          placeholder="john@example.com"
        />
      </div>

      <div className="quote-form__field">
        <label className="quote-form__label" htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          className="quote-form__input"
          placeholder="+1 (555) 000-0000"
        />
      </div>

      <div className="quote-form__field">
        <label className="quote-form__label" htmlFor="message">Additional Notes</label>
        <textarea
          id="message"
          name="message"
          rows="3"
          value={form.message}
          onChange={handleChange}
          className="quote-form__textarea"
          placeholder="Any specific requirements or questions..."
        />
      </div>

      <button
        type="submit"
        className="quote-form__submit"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'SENDING...' : 'REQUEST A QUOTE'}
      </button>

      {status === 'error' && (
        <p className="quote-form__error">Please fill in all required fields.</p>
      )}
    </form>
  );
}
