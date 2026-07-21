import React from 'react'
import '../../styles/client/dashboard.css'
import Sidebar from '../../components/Sidebar'

export default function Dashboard() {
    return (
        <>
            <Sidebar />
            <div className='dashboard'>
                <div className='dashboard-welcome-card'>
                    <h1>
                        Welcome to the LMS
                    </h1>
                    <p>Manage your students, courses, and announcemnets in one place</p>
                </div>

                <div className='dashboard-cards'>
                    <div className='dashboard-card'>
                        <h2>120</h2>
                        <p>Assignments</p>
                    </div>

                    <div className='dashboard-card'>
                        <h2>8</h2>
                        <p>Courses</p>
                    </div>

                    <div className='dashboard-card'>
                        <h2>10</h2>
                        <p>Announcements</p>
                    </div>

                    <div className='dashboard-card'>
                        <h2>4</h2>
                        <p>Projects</p>
                    </div>
                </div>
            </div>
        </>
    )
}
