import React from 'react'
import './dock.scss'
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import githubpng from "../assets/github.png"
import finderpng from "../assets/finder.png"
import linkpng from "../assets/link.png"
import notepng from "../assets/notes.png"
import calendarpng from "../assets/calendar.png"
import pdfpng from "../assets/pdf.png"
import spotifypng from "../assets/spotify.png"
import terminalpng from "../assets/terminal.png"
import mailpng from "../assets/mail.png"

const Dock = ({windowState, setWindowState}) => {
  const apps = [
    { name: "Finder", icon: finderpng, action: () => setWindowState(state => ({...state, welcome: true})), class: "icon2 finder welcome" },
    { name: "Github", icon: githubpng, action: () => setWindowState(state => ({...state, github: true})), class: "icon2 github" },
    { name: "Notes", icon: notepng, action: () => setWindowState(state => ({...state, note: true})), class: "icon2 note" },
    { name: "Resume", icon: pdfpng, action: () => setWindowState(state => ({...state, resume: true})), class: "icon2 pdf iconlink" },
    { name: "Calendar", icon: calendarpng, action: () => window.open("https://calendar.google.com/", "_blank"), class: "icon2 calender" },
    { name: "Spotify", icon: spotifypng, action: () => setWindowState(state => ({...state, spotify: true})), class: "icon2 spotify iconspotify" },
    { name: "Mail", icon: mailpng, action: () => window.open("mailto:meetsc04@gmail.com", "_blank"), class: "icon2 mail" },
    { name: "LinkedIn", icon: linkpng, action: () => window.open("https://www.linkedin.com/in/meet-chauhan-5574a4264/", "_blank"), class: "icon2 link iconlink" },
    { name: "Terminal", icon: terminalpng, action: () => setWindowState(state => ({...state, cli: true})), class: "icon2 cli" }
  ];

  return (
    <>
      <footer className='dock desktop-dock'>
        {apps.map((app, index) => (
            <div key={index} className="icon" onClick={() => { app.action() }}>
                <img src={app.icon} className={app.class} alt={app.name} />
            </div>
        ))}
      </footer>

      <div className="mobile-desktop-grid">
         {apps.map((app, index) => (
             <div key={index} className="mobile-app-icon" onClick={() => { app.action() }}>
                 <div className="icon-container">
                     <img src={app.icon} className={app.class} alt={app.name} />
                 </div>
                 <span>{app.name}</span>
             </div>
         ))}
      </div>
    </>
  )
}

export default Dock