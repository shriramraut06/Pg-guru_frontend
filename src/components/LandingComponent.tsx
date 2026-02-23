import React from 'react'

const LandingComponent: React.FC = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      {/* Welcome Section */}
      <section style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1>Welcome to Sunshine PG</h1>
        <p>Your comfortable and secure home away from home.</p>
      </section>

      {/* About PG Section */}
      <section style={{ marginBottom: '2rem' }}>
        <h2>About Our PG</h2>
        <p>
          Sunshine PG offers fully furnished rooms with 24/7 security, high-speed Wi-Fi, and homely meals.
          Our PG is located in a safe and accessible area, perfect for students and professionals.
        </p>

        <h3>Facilities</h3>
        <ul>
          <li>Single & Shared Rooms</li>
          <li>24/7 Security</li>
          <li>Wi-Fi & Study Area</li>
          <li>Daily Housekeeping</li>
          <li>Homely Meals</li>
        </ul>

        <h3>Location</h3>
        <p>123 Sunshine Street, Cityville, State, Country</p>
      </section>

      {/* Contact Section */}
      <section>
        <h2>Contact Us</h2>
        <p>Email: info@sunshinepg.com</p>
        <p>Phone: +91-9876543210</p>
        <p>Website: www.sunshinepg.com</p>
      </section>
    </div>
  )
}

export default LandingComponent