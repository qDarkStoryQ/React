import React from "react";

function Registration() {

    function Reg() {
        const loginInput = document.getElementById('login').value
        const passwordInput = document.getElementById('password').value
        const emailInput = document.getElementById('email').value
        const data = {
            login: loginInput,
            password: passwordInput,
            email:emailInput
        }

        console.log(data)

        const api = 'http://localhost:9001/registration'

        // можно просто fetch('http://localhost:9001/registration', ....)

        fetch(api,{
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
            
        })
        .then (response => response.json())
        .then ((response) => console.log(response))
        }

    
        return(
            <>
            <h1>Регистрация</h1>
            <input id='login' type="text"  placeholder="Логин"></input>
            <input id='password' type="password" placeholder="Пароль"></input>
            <input id='email' type="email" placeholder="Почта"></input>
            <button onClick={Reg}>Зарегистрироваться</button>
            </>
    )
}

export default Registration