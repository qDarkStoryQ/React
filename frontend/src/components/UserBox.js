import React from 'react'
import './UserBox.css'

function UserBox({setModalBox}) {
    return(
        <div className='UserBox'>
            <button onClick={() => setModalBox('Registration')}>Регистрация</button>
            <button onClick={() => setModalBox ('Login')}>Авторизация</button>
        </div>
    )
}

export default UserBox