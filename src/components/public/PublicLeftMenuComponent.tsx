import React from 'react'
import { NavLink } from 'react-router-dom'

const PublicLeftMenuComponent: React.FC = () => {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    display: 'block',
    padding: '0.5rem',
    marginBottom: '0.5rem',
    width: '100%',
    background: isActive ? '#d0d0d0' : '#ffffff',
    textDecoration: 'none',
    color: 'black'
  })

  return (
    <aside style={{ width: '200px', background: '#f0f0f0', padding: '1rem' }}>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>
          <NavLink to="/" style={linkStyle}>
            Landing Page
          </NavLink>
        </li>

        <li>
          <NavLink to="/login" style={linkStyle}>
            Login
          </NavLink>
        </li>

        <li>
          <NavLink to="/signup" style={linkStyle}>
            Signup
          </NavLink>
        </li>

        <li>
          <NavLink to="/enquiry" style={linkStyle}>
            Enquiry Form
          </NavLink>
        </li>

        <li>
          <NavLink to="/facilities" style={linkStyle}>
            Facilities
          </NavLink>
        </li>
      </ul>
    </aside>
  )
}

export default PublicLeftMenuComponent