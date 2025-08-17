import React from "react";

function Login() {

    function Log() {
        const loginInput = document.getElementById('login').value
        const passwordInput = document.getElementById('password').value
        const data = {
            login: loginInput,
            password: passwordInput
        }
        

        console.log(data)




        const api = 'http://localhost:9001/login'

        fetch (api, {
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then((response) => {
            console.log(response)
            localStorage.setItem('token', response.token)
        })
    }


    return(
        <>
        <h1>Авторизация</h1>
        <input id='login' type="text" placeholder="Логин"></input>
        <input id='password' type="password" placeholder="Пароль"></input>
        <button onClick={Log}>Войти</button>
        </>
    )
}

export default Login
