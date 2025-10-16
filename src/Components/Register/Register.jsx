import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'
import React, { useState } from 'react'
import { Form, NavLink } from 'react-router'
import { auth } from '../../firebase.init'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";




const Register = () => {

    // Email/Password Successful message (useState boolean দেওয়ার কারন হল এটা সঠিক কিনা যাচাই করার জন্য)
    const [success, setSuccess] = useState(false)

    // Error Solve & Showing Message UI
    const [error, setError] = useState('')

    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;
        const terms = e.target.terms.checked;
        console.log(email, password,terms)

        // Password Validation
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{6,}$/;
        if (!passwordRegex.test(password)) {
            setError("Password must be at least 6 characters long and include at least one uppercase letter, one lowercase letter, and one special character.");
            return
        }

        // যদি Email/Password ঠিক থাকে তাহলে Error Message দেখাবে না 
        setError('')

        // যদি error থাকে তাহলে success message দেখাবে না বরং error messsage দেখাবে
        setSuccess(false)

        if (!terms) {
            setError('Please Accept Our Terms and Condition')
            return
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user)
                setSuccess(true)

                // যদি Success হয় তাহলে fieldset reset হয়ে যাবে 
                e.target.reset()

                // send email verification 
                sendEmailVerification (result.user)
                .then ( () => {
                    alert ('Please Login Your Email and Verify Your Email Address')
                })

            })
            .catch(error => {
                console.log('error happend', error.message)
                setError(error.message)
            })
    }

    const handlePassword = (e) => {
        e.preventDefault()
        setShowPassword(!showPassword)
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-2xl font-bold">Register Now!</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" name='email' className="input" placeholder="Email" />

                                <div className='relative'>
                                    <label className="label">Password</label>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name='password'
                                        className="input"
                                        placeholder="Password" />
                                    <button onClick={handlePassword} className="btn btn-xs absolute top-6 right-5">
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>

                                <div>
                                    <label className="label">
                                        <input 
                                        type="checkbox" 
                                        name='terms'
                                        className="checkbox" />
                                       Accecpt Our Terms and Conditions
                                    </label>
                                </div>
                                
                                <button className="btn btn-neutral mt-4">Register</button>
                            </fieldset>
                            {
                                success && <p className='text-green-500'>Account Created Successfully</p>
                            }
                            {
                                error && <p className='text-amber-500'>{error}</p>
                            }
                        </form>
                        <p>Already Have An Account? Please <NavLink to = "/login" className= "text-blue-600 underline">Login</NavLink></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register