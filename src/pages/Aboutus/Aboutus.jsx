import React from 'react'
import { FaLaptop, FaHeadset, FaTruck } from 'react-icons/fa6'
import pcImage from '../../assets/pc.png'
import gamingImage from '../../assets/pc.png'
import supportImage from '../../assets/pc.png'

import { FaShieldAlt, FaTools } from "react-icons/fa";


const Aboutus = () => {
    return (
        <div className="lg:mx-16 mx-auto px-6 py-20 mt-16">
            {/* HEADER */}
            <div className="text-center mb-16">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
                    About VertexPCSolutions
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                    Your trusted partner for high-performance PCs, laptops, and gaming gear.
                    We deliver quality, reliability, and unbeatable customer service.
                </p>
            </div>

            {/* MAIN PARAGRAPHS */}
            <div className="space-y-8 text-gray-700 text-lg leading-relaxed">
                <p>
                    VertexPCSolutions was founded with the mission to provide top-of-the-line computing solutions to tech enthusiasts, students, and professionals.
                    From custom gaming rigs to office laptops, we ensure that every product meets rigorous quality standards before it reaches your hands.
                </p>
                <p>
                    Over the years, we have expanded our offerings to include premium peripherals, accessories, and components.
                    Our dedicated team works tirelessly to source the latest technology from trusted brands like Intel, AMD, Apple, and NVIDIA.
                </p>
                <p>
                    Customer satisfaction is our highest priority. We provide expert guidance, quick delivery, and responsive support to make your buying experience seamless.
                    Whether you're building a high-performance workstation or upgrading your gaming setup, we are here to help every step of the way.
                </p>
                <p>
                    We believe in innovation and keeping up with the latest trends in computing technology.
                    Our blog and newsletters offer insights, tips, and tutorials to help our customers make informed decisions about their purchases and stay ahead in the tech world.
                </p>
                <p>
                    At VertexPCSolutions, we combine passion for technology with a commitment to quality and reliability.
                    Join thousands of satisfied customers and experience why we are the go-to destination for computers, gaming, and accessories in Sri Lanka.
                </p>
            </div>

            {/* FEATURE CARDS */}
            <div className="mt-16 grid lg:grid-cols-3 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition">
                    <FaLaptop className="h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">High-Performance PCs</h3>
                    <p className="text-gray-600">
                        Custom-built desktops and laptops optimized for gaming, work, and creative projects.
                    </p>
                    <img src={pcImage} alt="High Performance PCs" className="mt-4 h-40 object-contain" />
                </div>

                <div className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition">
                    <FaHeadset className="h-12 w-12 text-green-500 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Premium Accessories</h3>
                    <p className="text-gray-600">
                        From gaming headsets to keyboards, we provide reliable peripherals to enhance your computing experience.
                    </p>
                    <img src={gamingImage} alt="Gaming Accessories" className="mt-4 h-40 object-contain" />
                </div>

                <div className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition">
                    <FaShieldAlt className="h-12 w-12 text-red-500 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Trusted & Secure</h3>
                    <p className="text-gray-600">
                        Every product we sell is quality-checked and comes with secure warranty and support options.
                    </p>
                    <img src={supportImage} alt="Secure & Trusted" className="mt-4 h-40 object-contain" />
                </div>
            </div>

            {/* ADDITIONAL INFO CARDS */}
            <div className="mt-16 grid md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-2xl p-8 flex items-center gap-6 shadow-lg hover:shadow-2xl transition">
                    <FaTruck className="h-12 w-12 text-blue-600" />
                    <div>
                        <h3 className="text-xl font-semibold">Fast & Reliable Delivery</h3>
                        <p className="text-gray-700 mt-1">
                            Our logistics team ensures that your products arrive quickly and safely, anywhere in Sri Lanka.
                        </p>
                    </div>
                </div>

                <div className="bg-green-50 rounded-2xl p-8 flex items-center gap-6 shadow-lg hover:shadow-2xl transition">
                    <FaTools className="h-12 w-12 text-green-600" />
                    <div>
                        <h3 className="text-xl font-semibold">Expert Support</h3>
                        <p className="text-gray-700 mt-1">
                            Our knowledgeable staff is ready to assist you with setup, troubleshooting, or any product inquiries.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Aboutus
