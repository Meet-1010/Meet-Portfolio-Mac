import React from 'react'
import "./nav.scss"
import DateTime from './DateTime'
import applesvg from "../assets/apple.svg"
import wifisvg from "../assets/wifi.svg"

const Nav = ({windowState, setWindowState}) => {
  return (
    <nav>
        <div className='left'>
            <div className="apple-icon">
                <img src={applesvg} className='appleicon' alt="" />
            </div>

            <div className="nav-item">
                <p
                className="nav-link"
                onClick={() => {setWindowState(state => ({...state, welcome: true})) }}
                >Meet Chauhan</p>
            </div>

            <div className="nav-item">
                <p
                className="nav-link"
                onClick={() => {setWindowState(state => ({...state, resume: true})) }}
                >File</p>
            </div>

            <div className="nav-item dropdown-container">
                <p className="nav-link">Window</p>
                <div className="dropdown-menu">
                    <p onClick={() => setWindowState(state => ({...state, welcome: true}))}>Finder</p>
                    <p onClick={() => setWindowState(state => ({...state, github: true}))}>Github</p>
                    <p onClick={() => setWindowState(state => ({...state, note: true}))}>Notes</p>
                    <p onClick={() => setWindowState(state => ({...state, resume: true}))}>Resume</p>
                    <p onClick={() => setWindowState(state => ({...state, spotify: true}))}>Spotify</p>
                    <p onClick={() => setWindowState(state => ({...state, cli: true}))}>Terminal</p>
                </div>
            </div>

            <div className="nav-item terminal">
                <p className="nav-link"
                onClick={() => {setWindowState(state => ({...state, cli: true})) }}
                >Terminal</p>
            </div>

        </div>
        <div className="right">
            <div className="nav-icon">
                <img src={wifisvg} className='wifiicon' alt="" />
            </div>

            <div className="nav-item">
                <DateTime />
            </div>
        </div>
    </nav>
  )
}

export default Nav