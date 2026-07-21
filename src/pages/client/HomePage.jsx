import React from 'react'
import Navbar from '../../components/Navbar'
import '../../styles/client/homepage.css'
import { Button } from 'antd'


export default function HomePage() {
    return (
        <>
            <Navbar />

            <section id='home' className='homepage-main'>
                <div className='homepage-main-content'>
                    <h1>Welcome to Our Learning Management System</h1>
                    <p>
                        Learn anytime, anywhere. Access courses, assignments, and learning resources in one place.
                    </p>

                    <Button className='homepage-main-btn'>Get Started</Button>
                </div>
            </section>

            <section id='about' className='homepage-section'>
                <h2>About Us</h2>
                <p>
                    Our LMS is designed to provide students and teachers with
                    an easy, organized, and interactive learning experience.
                </p>
            </section>

            <section id='courses' className='homepage-section'>
                <h2>Courses</h2>

                <div className='homepage-course-container'>
                    <div className='homepage-course-card'>
                        <h3>Web Development</h3>
                        <p>
                            Learn HTML, CSS, JavaScript, and React.
                        </p>
                    </div>

                    <div className='homepage-course-card'>
                        <h3>Database Management</h3>
                        <p>
                            Master SQL and modern database concepts
                        </p>
                    </div>

                    <div className='homepage-course-card'>
                        <h3>Programming</h3>
                        <p>
                            Build applications using Java and Python
                        </p>
                    </div>
                </div>
            </section>


            <section id='services' className='homepage-section'>
                <h2>Services</h2>

                <div className='homepage-services-container'>
                    <div className='homepage-services-card'>
                        <h3>Online Classes</h3>
                        <p>
                            Attend live and recorded lectures.
                        </p>
                    </div>

                    <div className='homepage-services-card'>
                        <h3>Assignments </h3>
                        <p>
                            Submit projects and track your progress.
                        </p>
                    </div>

                    <div className='homepage-services-card'>
                        <h3>Certificates</h3>
                        <p>
                            Earn certificates after course completion.
                        </p>
                    </div>
                </div>
            </section>

            <footer className='footer'>
                <p>@2026 LMS. All Rights Reserved.</p>
            </footer>
        </>
    )
}
