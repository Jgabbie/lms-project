import React from 'react'
import { Button } from 'antd'
import '../../styles/client/loginpage.css'

export default function LoginPage() {


    return (
        <div className='loginpage-container'>
            <div className='loginpage-left'>

                <div className="loginpage-card">
                    <h1>Welcome to LMS</h1>

                    <p className='loginpage-subtitle'>Enter your account details to continue</p>

                    <form>
                        <div className='loginpage-formgroup'>
                            <label className='loginpage-label'>Email Address</label>
                            <input
                                className='loginpage-input'
                                type='email'
                                placeholder='Enter Email Address'
                                required
                            />
                        </div>

                        <div className='loginpage-formgroup'>
                            <label className='loginpage-label'>Password</label>
                            <input
                                className='loginpage-input'
                                type='email'
                                placeholder='Enter Email Address'
                                required
                            />
                        </div>

                        <div className='loginpage-forgetpass'>
                            <p>Forgot password?</p>
                        </div>

                        <div className='loginpage-actions'>
                            <Button
                                type='primary'
                                className='loginpage-button'
                            >
                                Login
                            </Button>
                        </div>


                    </form>
                </div>
            </div>




            <div className='loginpage-right'>

            </div>

        </div>
    )
}
