import React from 'react'
import { FiArrowUpRight, FiShield } from "react-icons/fi"
import heroImage from "../../assets/techpc.png"
import bgImage from "../../assets/4k.jpg"

const Hero = () => {
    return (
        <section className="relative md:pt-60 pt-40 pb-24 overflow-hidden min-h-screen">
            {/* BACKGROUND IMAGE */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{ backgroundImage: `url(${bgImage})` }}
            ></div>

            {/* GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-black opacity-80 z-10"></div>

            <div className="relative max-w-7xl mx-auto px-6 z-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

                    {/* LEFT CONTENT */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-sm border border-black/5 text-sm font-semibold text-gray-700">
                            <FiShield className="text-blue-600" />
                            Secure Enterprise Technology
                        </div>

                        <h1 className="mt-8 text-4xl md:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-tight">
                            Engineering <br />
                            Trusted Digital <br />
                            Infrastructure
                        </h1>

                        <p className="mt-6 max-w-lg text-lg text-white leading-relaxed">
                            We design and build secure, scalable, and future-ready IT systems
                            that power modern enterprises and high-growth businesses.
                        </p>

                        <div className="mt-12 flex flex-wrap gap-5">
                            <a
                                href="/contact"
                                className="inline-flex items-center gap-2 px-9 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                            >
                                Start a Project
                                <FiArrowUpRight className="w-5 h-5" />
                            </a>

                            <a
                                href="/services"
                                className="inline-flex items-center px-9 py-4 rounded-xl bg-white text-gray-900 font-semibold border border-black/10 hover:border-black transition"
                            >
                                Explore Services
                            </a>
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="relative flex justify-center lg:justify-end">
                        {/* Decorative Blur Circles */}
                        <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 right-0 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl"></div>

                        {/* Hero Image */}
                        <div className="relative w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl">
                            <img
                                src={heroImage}
                                alt="Technology Solutions"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero
