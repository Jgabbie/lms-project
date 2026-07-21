import React from 'react'
import '../styles/components/navbar.css'

export default function Navbar() {
    return (
        <>
            <nav className='navbar'>
                <div className='navbar-logo'>
                    <h2>LMS</h2>
                </div>

                <ul className='navbar-links'>
                    <li><a href='#home'>Home</a></li>
                    <li><a href='#about'>Courses</a></li>
                    <li><a href='#courses'>About Us</a></li>
                    <li><a href='#services'>Services</a></li>
                </ul>

                <div className="navbar-user">
                    <span>Login</span>
                </div>
            </nav>
        </>
    )
}
