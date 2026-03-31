import React from 'react'
import './bootScreen.scss'
import appleSvg from '../assets/apple.svg'

const BootScreen = () => {
  return (
    <div className="boot-screen">
      <div className="boot-content">
        <img src={appleSvg} alt="Apple Logo" className="apple-logo" />
        <div className="loading-bar-container">
          <div className="loading-bar"></div>
        </div>
      </div>
    </div>
  )
}

export default BootScreen
