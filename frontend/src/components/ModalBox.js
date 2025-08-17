import React from "react";
import './ModalBox.css'

function ModalBox({setModalBox, children}) {
    return(
        <>
        <div className="ModalBox">
        {children}
        </div>

        <div className="echo" onClick={() => setModalBox('none')}>

        </div>
        </>
        
    )
}

export default ModalBox