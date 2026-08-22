import { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/api/waitlist/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // We package the email state from the input field into a JSON object
        body: JSON.stringify({ email: email }),
      });

      if (response.ok) {
        // If Spring Boot sends back a 200 OK, we show the success UI!
        setSubmitted(true);
      } else {
        // If Spring Boot throws an error (like "already on the waitlist")
        const errorText = await response.text();
        alert(errorText);
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("The CampusPulse servers are taking a quick nap. Try again in a minute!");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="badge">🚀 Launching August 2026</div>
        <h1 className="title">CampusPulse</h1>
        <p className="subtitle">
          The ultimate academic and social hub. Never miss a CAT date. Never miss a local gig.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="form-group">
            <input
              type="email"
              placeholder="Enter your student email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="email-input"
            />
            <button type="submit" className="submit-btn">Join the Waitlist</button>
          </form>
        ) : (
          <div className="success-message">
            <h3>🎉 You're on the list!</h3>
            <p>Check your email soon. Want to earn a 20% cut on campus event tickets? Reply to our welcome email to apply as a Verified Class Rep.</p>
          </div>
        )}

        {/* Existing Features Section */}
        <div className="features">
          <div className="feature-item">📅 Auto-Synced Timetables</div>
          <div className="feature-item">🎟️ M-Pesa Event Ticketing</div>
          <div className="feature-item">📱 Offline SMS Alerts</div>
        </div>

        {/* NEW FAQ SECTION */}
        <div className="faq-section">
          <h3 className="faq-title">Quick FAQs</h3>

          <div className="faq-list">
            <div className="faq-item">
              <strong>How does M-Pesa ticketing work?</strong>
              <p>Purchase event tickets via a secure STK push. Your digital receipt is instantly tied to your student profile for quick scanning at the door.</p>
            </div>

            <div className="faq-item">
              <strong>Do I need Wi-Fi for alerts?</strong>
              <p>Nope! We route critical updates (like sudden CAT room changes or ticket drops) through offline SMS so you are always in the loop.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;