import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin, FaUser, FaYoutube } from 'react-icons/fa6'

const Reviews = () => {
    const review = [
        {
            name: "John Perera",
            post: "University Student",
            desc: "I bought a laptop for my studies and programming work. It performs really well for coding and daily use, and the delivery was quick and secure.",
            icon: FaUser,
        },
        {
            name: "Nimali Fernando",
            post: "Software Engineer",
            desc: "Purchased a workstation for development work. The specs were exactly as listed and the system is fast, stable, and reliable for long hours.",
            icon: FaUser,
        },
        {
            name: "Kasun Jayasinghe",
            post: "Gamer",
            desc: "Ordered a gaming PC and accessories. Frame rates are excellent and everything was properly tested before shipping. Very satisfied with the build quality.",
            icon: FaUser,
        },
        {
            name: "Chamika Silva",
            post: "IT Undergraduate",
            desc: "Bought computer parts for my first PC build. Customer support guided me with compatibility and the system works perfectly without any issues.",
            icon: FaUser,
        },
    ]

    return (
        <div className="lg:mx-16 mx-auto px-6 py-12">
            {/* Section Header */}
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold uppercase tracking-wide">
                    Customer Feedback
                </h1>
                <p className="text-gray-500 mt-2">
                    Real reviews from our satisfied customers
                </p>
            </div>

            {/* Reviews Grid */}
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
                {review.map((data, index) => (
                    <div
                        key={index}
                        className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
                    >
                        {/* Icon */}
                        <div className="flex justify-center mb-4">
                            <div className="h-14 w-14 rounded-full bg-gray-100 flex items-center justify-center">
                                <data.icon className="h-7 w-7 text-gray-600" />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="text-center">
                            <h1 className="font-semibold text-lg">
                                {data.name}
                            </h1>

                            <p className="text-sm text-blue-600 font-medium mt-1">
                                {data.post}
                            </p>

                            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                                “{data.desc}”
                            </p>
                        </div>

                        <div className="flex justify-center mt-4 space-x-4">
                            <FaFacebook className='h-6 w-6'/>
                            <FaLinkedin className='h-6 w-6'/>
                            <FaYoutube className='h-6 w-6'/>
                            <FaInstagram className='h-6 w-6'/>                            
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Reviews
