import React, { useState } from 'react'
import { Rnd } from 'react-rnd'
import './window.scss'

let globalZIndexCounter = 10;

const MacWindow = ({children, width="44vw", height="40vw",x = 300, y = 200, windowName, setWindowState}) => {
  
  const [zIndex, setZIndex] = useState(() => ++globalZIndexCounter);

  const bringToFront = () => {
      setZIndex(++globalZIndexCounter);
  };

  return (
    <Rnd
    className="rnd-window"
    style={{ zIndex }}
    onMouseDownCapture={bringToFront}
    dragHandleClassName="nav"
    default={{
        width: width,
        height: height,
        x:x,
        y:y
    }}
    >
        <div className="window">
            <div className="nav">       
                <div className="dots">
                    <div 
                    onClick={(e) => {
                        e.stopPropagation();
                        setWindowState(state => ({ ...state, [windowName]: false }))
                    }}
                    onTouchStart={(e) => {
                        e.stopPropagation();
                        setWindowState(state => ({ ...state, [windowName]: false }))
                    }}
                    className="dot red"><span className="close-icon">&#10005;</span></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>

                <div className="title">
                    <p>MeetChauhan - {windowName}</p>
                </div>
            </div>
            <div className="main-content">
                {children}
            </div>
        </div>
    </Rnd>
  )
}

export default MacWindow