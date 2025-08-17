import React, {useState} from 'react';
import './LK.css'


// не получилось сделать так, чтобы данные пользователя отображались в ЛК
function LK() {

    const[user, setUser] = useState({
        login: 'test-login',
        email: 'test-email',
        password:'test-password'
    })

    const[editMode, setEditMode] = useState(false)

    const Change = (e) => {
        const {name, value} = e.target;
        setUser({...user, [name]:value})
    }
    
    const Save = () => {
        console.log('Данные изменены', user);
        setEditMode(false)
    }
    
    
    return(
        <div className='LK'>
            <h1>Профиль</h1>
            
            {editMode  ? (
                <div className='edit-true'>  
                <label> 
                    Логин: 
                    <input 
                    name="login"
                    value={user.login}
                    onChange={Change}  >
                    </input>
                </label>
                <label> 
                    Email: 
                    <input 
                    name="email"
                    value={user.email}
                    onChange={Change}  >
                    </input>
                </label>
                <label> 
                    Пароль: 
                    <input 
                    name="password"
                    value={user.password}
                    onChange={Change}  >
                    </input>
                </label>

                <div className='edit-btn'>
                    <button onClick={Save}>Сохранить</button>
                    <button onClick = {() => setEditMode(false)}>Отмена</button>
                </div>
                 </div>
            ) : (
                <div className='edit-false'>
                    <p><b>Логин:</b> {user.login}</p>
                    <p><b>Email:</b> {user.email}</p>
                    <p><b>Пароль:</b> {user.password}</p>
                    <button onClick={() => setEditMode(true)}>Редактировать профиль</button>
                </div>
            ) }

        </div>
    )
}

export default LK