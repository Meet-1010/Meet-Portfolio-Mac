import React from 'react'
import MacWindow from './MacWindow'
import "./resume.scss"

const Resume = ({ windowName, setWindowState }) => {
  return (
    <MacWindow windowName={windowName} setWindowState={setWindowState}>
      <div className="resume-window">
        <object 
          data="/Meet_Chauhan_Full_Stack_Developer.pdf" 
          type="application/pdf" 
          width="100%" 
          height="100%"
        >
            <p>Your browser does not support PDFs. <a href="/Meet_Chauhan_Full_Stack_Developer.pdf" target="_blank">Download the PDF</a>.</p>
        </object>
      </div>
    </MacWindow>
  )
}

export default Resume