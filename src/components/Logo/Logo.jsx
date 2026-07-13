import React from 'react'

const Logo = ({ width = '100px' }) => {
  return (
    <img src="/Logo.png" alt="Logo" style={{ width, height: 'auto', borderRadius: '50%',  }} />
  )
}

export default Logo
