import React, { useState } from 'react'

type EnquiryData = {
  fullName: string
  email: string
  mobile: string
  roomType: string
  message: string
}

type AdmissionEnquiryProps = {
  onSubmitEnquiry?: (data: EnquiryData) => void
}

const AdmissionEnquiryComponent: React.FC<AdmissionEnquiryProps> = ({
  onSubmitEnquiry
}) => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [roomType, setRoomType] = useState('Single')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const enquiryData: EnquiryData = {
      fullName,
      email,
      mobile,
      roomType,
      message
    }

    if (onSubmitEnquiry) {
      onSubmitEnquiry(enquiryData)
    }

    console.log('Enquiry Submitted:', enquiryData)
    alert('Your enquiry has been submitted successfully!')

    // Reset form
    setFullName('')
    setEmail('')
    setMobile('')
    setRoomType('Single')
    setMessage('')
  }

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', padding: '2rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Admission Enquiry</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Mobile</label>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Preferred Room Type</label>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          >
            <option value="Single">Single</option>
            <option value="Shared">Shared</option>
            <option value="Deluxe">Deluxe</option>
          </select>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '0.5rem 1rem',
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Submit Enquiry
        </button>
      </form>
    </div>
  )
}

export default AdmissionEnquiryComponent