import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth'
import React, { useRef, useState } from 'react'
import { auth } from '../../firebase.init'
import { Link } from 'react-router'

const Login = () => {

    const [error, setError] = useState('')

    // password reset
    const emailRef = useRef()

    const handleLogin = (e) => {
        e.preventDefault()

        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password)

        setError('')

        signInWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user)

                // Email Verify
                if (!result.user.emailVerified) {
                    alert('Please Verify Your Email Address')
                }

            })
            .catch(error => {
                console.log(error.message)
                setError(error.message)
            })

    }


    // forgot password handler
    const handleResetPassword = (e) => {
        e.preventDefault()
        
        const email = emailRef.current.value;
        console.log('forgot password',email)

        sendPasswordResetEmail(auth, email)
        .then(() => {
            alert('Please Check Your Email')
        })
        .catch((error) => {
        console.log(error.message)
        })

    }
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl m-auto mt-10">
            <h1 className="text-5xl font-bold">Login now!</h1>
            <div className="card-body">
                <form onSubmit={handleLogin}>
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input 
                        type="email" 
                        name='email' 
                        // useRef
                        ref={emailRef}

                        className="input" 
                        placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" name='password' className="input" placeholder="Password" />
                        <div onClick={handleResetPassword}><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                    {
                        error && <p className='text-amber-500'>{error}</p>
                    }
                </form>
                <p>New To Our Website? Please <Link to="/register" className="text-blue-600 underline">Register</Link></p>
            </div>
        </div>
    )
}

export default Login