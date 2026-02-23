import React from 'react'

const InformationComponent: React.FC = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '2rem' }}>
      
      <h1>PG Information</h1>

      {/* Food Menu Section */}
      <section style={{ marginBottom: '2rem' }}>
        <h2>🍽 Weekly Food Menu Preview</h2>
        <table border={1} cellPadding={10} style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Day</th>
              <th>Breakfast</th>
              <th>Lunch</th>
              <th>Dinner</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monday</td>
              <td>Idli & Sambar</td>
              <td>Rice, Dal, Curry</td>
              <td>Chapati & Paneer</td>
            </tr>
            <tr>
              <td>Tuesday</td>
              <td>Dosa</td>
              <td>Veg Biryani</td>
              <td>Rice & Rajma</td>
            </tr>
            <tr>
              <td>Wednesday</td>
              <td>Upma</td>
              <td>Rice & Sambar</td>
              <td>Chapati & Mix Veg</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Room Availability Section */}
      <section style={{ marginBottom: '2rem' }}>
        <h2>🏠 Rooms Available</h2>
        <ul>
          <li>Single Room – 5 Available</li>
          <li>Shared Room (2 Sharing) – 3 Available</li>
          <li>Deluxe Room – 2 Available</li>
        </ul>
      </section>

      {/* Pricing Section */}
      <section>
        <h2>💰 Pricing Details</h2>
        <ul>
          <li>Single Room – ₹8,000 / month</li>
          <li>Shared Room – ₹6,000 / month</li>
          <li>Deluxe Room – ₹10,000 / month</li>
          <li>Food Charges Included</li>
        </ul>
      </section>

    </div>
  )
}

export default InformationComponent