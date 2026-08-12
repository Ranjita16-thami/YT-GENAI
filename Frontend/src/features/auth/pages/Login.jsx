import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import '../auth.form.scss'
import { useAuth } from '../hooks/useAuth';

const Login = () => {
    const { loading, handleLogin} = useAuth()
    
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here(reload huna didaina)
        handleLogin({email,password}) //yo handle loginfun le sabai nai handle garxa jastai kati bela api call garera user ko data frontend ma store garne ho  kati bela loading state ko true garne ho
    }

    if(loading){
        return (<main><h1>Loading......</h1></main>)
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login </h1>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                        onChange={(e) => setEmail(e.target.value)}//two way binding garera email ko value set garxam
                        type="email" name="email" id="email" placeholder='Enter your email' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                        onChange={(e) => setPassword(e.target.value)}//two way binding garera password ko value set garxam
                        type="password" name="password" id="password" placeholder='Enter your password' />
                    </div>

                    <button className="button primary-button">Login </button>

                </form>

                <p>Don't have an account? <Link to={"/register"} >Register</Link> </p>
            </div>
        </main>
    );
}   

export default Login;