import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/components/sidebar.css'
import { Button } from 'antd'
import { BarsOutlined, CloseOutlined } from '@ant-design/icons'


export default function Sidebar() {

    const [open, setOpen] = useState(false)

    return (
        <>
            <div
                className="sidenav"
                style={{ width: open ? "250px" : "0" }}
            >
                <Button
                    className='closebtn'
                    onClick={() => setOpen(false)}
                >
                    <CloseOutlined />
                </Button>

                <div className='sidebar-profile'>
                    <img
                        src='https://via.placeholder.com/80'
                        alt='User'
                        className='sidebar-profile-image'
                    />

                    <h3 className='sidebar-profile-name'>Juan Dela Cruz</h3>
                    <p className='sidebar-profile-role'>Student</p>
                </div>

                <Link to="/home">Dashboard</Link>
                <Link to="/courses">Profile</Link>
                <Link to="/students">Courses</Link>
                <Link to="/profile">Assignments</Link>
            </div>

            <span
                className='openbtn'
                onClick={() => setOpen(true)}
            >
                <BarsOutlined />
            </span>

            {/* <div
                id="main"
                style={{ marginLeft: open ? "250px" : "0" }}
            >
                ...
            </div> */}
        </>
    )
}
