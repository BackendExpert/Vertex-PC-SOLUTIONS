import React from 'react'
import Nav from '../components/navs/Nav'
import { Outlet } from 'react-router-dom'
import Footer from '../components/footers/Footer'

const Website = () => {
    return (
        <div>
            <div className="">
                <Nav />
            </div>
            <div className="">
                <Outlet />
            </div>
            <div className="">
                <Footer />
            </div>
        </div>
    )
}

export default Website