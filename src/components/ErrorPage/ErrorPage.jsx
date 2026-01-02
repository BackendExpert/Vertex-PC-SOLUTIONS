import React from 'react'
import { FiAlertTriangle, FiArrowLeft } from "react-icons/fi"

const ErrorPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white px-6">
            <div className="max-w-2xl text-center">
                <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl">
                    <FiAlertTriangle className="text-white w-10 h-10" />
                </div>

                <h1 className="mt-8 text-7xl font-extrabold tracking-tight text-gray-900">
                    404
                </h1>

                <p className="mt-4 text-xl font-semibold text-gray-800">
                    Page Not Found
                </p>

                <p className="mt-3 text-gray-600 leading-relaxed">
                    The page you’re looking for doesn’t exist or may have been moved.
                    Let’s get you back on track.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="/"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gray-900 text-white font-medium hover:bg-black transition"
                    >
                        <FiArrowLeft className="w-5 h-5" />
                        Back to Home
                    </a>

                    <a
                        href="/contact"
                        className="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-gray-300 text-gray-800 font-medium hover:border-black transition"
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ErrorPage
