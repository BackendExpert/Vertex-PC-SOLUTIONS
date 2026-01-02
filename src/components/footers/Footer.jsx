import React from 'react'
import { FaLocationDot, FaFacebook, FaLinkedin, FaYoutube, FaInstagram, FaCcVisa, FaCcMastercard, FaCcPaypal } from 'react-icons/fa6'
import { BiSupport } from "react-icons/bi"
import footerBg from "../../assets/4k.jpg"

const Footer = () => {
    const footergriddata = [
        {
            name: "Customer Care",
            links: ["FAQs", "Terms & Services", "Privacy Policy", "Contact Us", "Gift Cards"]
        },
        {
            name: "Help Support",
            links: ["Shipping Info", "Returns", "How to Order", "Track Order", "Size Guide"]
        },
        {
            name: "Company Info",
            links: ["About Us", "Blogs", "Careers", "Store Locations", "Testimonials"]
        },
        {
            name: "Our Shop",
            links: ["Gaming Gear", "Electronics", "Laptops", "Playstations", "More"]
        },
        {
            name: "My Account",
            links: ["Login", "Register", "Wishlist", "Track Orders", "Checkout"]
        },
        {
            name: "Top Brands",
            links: ["Apple", "Intel", "Acer", "Samsung", "Asus"]
        }
    ]

    return (
        <footer className="relative bg-slate-950 text-gray-300 overflow-hidden">
            {/* BACKGROUND IMAGE */}
            <div 
                className="absolute inset-0 z-0 opacity-20 bg-cover bg-center" 
                style={{ backgroundImage: `url(${footerBg})` }}
            ></div>

            {/* MAIN FOOTER */}
            <div className="relative z-10 lg:mx-16 mx-auto px-6 py-16">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* LEFT SECTION */}
                    <div className="lg:w-1/3">
                        <h1 className="uppercase font-semibold text-2xl text-white">
                            Our Locations
                        </h1>

                        <div className="mt-6 space-y-5">
                            <div>
                                <div className="flex items-center gap-2">
                                    <FaLocationDot className="text-blue-500" />
                                    <p className="text-blue-400 font-semibold">Kandy</p>
                                </div>
                                <p className="text-sm text-gray-400 mt-1">
                                    88, Cross Street, ABC
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <FaLocationDot className="text-blue-500" />
                                    <p className="text-blue-400 font-semibold">Colombo</p>
                                </div>
                                <p className="text-sm text-gray-400 mt-1">
                                    88, ABC Street, ABC
                                </p>
                            </div>
                        </div>

                        {/* NEWSLETTER */}
                        <div className="mt-8">
                            <h1 className="uppercase text-xl font-semibold text-white">
                                Newsletter
                            </h1>
                            <div className="flex mt-3">
                                <input
                                    className="w-full px-4 py-2 rounded-l bg-slate-900 border border-slate-700 text-sm focus:outline-none"
                                    placeholder="Enter your email"
                                />
                                <button className="px-4 bg-blue-600 text-white rounded-r hover:bg-blue-700 transition">
                                    Subscribe
                                </button>
                            </div>
                        </div>

                        {/* SUPPORT */}
                        <div className="mt-8 flex items-start gap-3">
                            <BiSupport className="text-blue-500 h-10 w-10" />
                            <div className="text-sm">
                                <p className="text-white font-medium">
                                    Call us now: +94 74 185 8060
                                </p>
                                <p className="text-gray-400">
                                    Email: aluwihare33@gmail.com
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT GRID */}
                    <div className="lg:w-2/3 border-t lg:border-t-0 lg:border-l border-slate-800 pt-10 lg:pt-0 lg:pl-10">
                        <div className="grid md:grid-cols-3 gap-8">
                            {footergriddata.map((data, index) => (
                                <div key={index}>
                                    <h1 className="uppercase font-semibold text-white mb-4">
                                        {data.name}
                                    </h1>
                                    <ul className="space-y-2 text-sm">
                                        {data.links.map((link, i) => (
                                            <li
                                                key={i}
                                                className="hover:text-blue-400 cursor-pointer transition"
                                            >
                                                {link}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* BOTTOM BAR */}
            <div className="border-t border-slate-800">
                <div className="lg:mx-16 mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">

                    {/* LEFT */}
                    <div className="text-gray-400">
                        © {new Date().getFullYear()} VertexPCSolutions | All rights reserved
                    </div>

                    {/* CENTER - PAYMENT OPTIONS */}
                    <div className="flex gap-4 text-2xl text-gray-400">
                        <FaCcVisa />
                        <FaCcMastercard />
                        <FaCcPaypal />
                    </div>

                    {/* RIGHT - SOCIAL LINKS */}
                    <div className="flex gap-4 text-xl">
                        <FaFacebook className="hover:text-blue-500 cursor-pointer transition" />
                        <FaLinkedin className="hover:text-blue-400 cursor-pointer transition" />
                        <FaYoutube className="hover:text-red-500 cursor-pointer transition" />
                        <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer
