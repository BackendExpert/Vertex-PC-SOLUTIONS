import React from 'react'
import { FaCheck } from 'react-icons/fa6'

const Price = () => {
    const plans = [
        {
            name: "Starter PC",
            price: 399,
            features: ["Intel i3 / AMD Ryzen 3", "8GB RAM", "256GB SSD", "Integrated Graphics", "Basic Support"],
        },
        {
            name: "Office Pro",
            price: 699,
            features: ["Intel i5 / AMD Ryzen 5", "16GB RAM", "512GB SSD", "Dedicated Graphics", "Extended Support"],
        },
        {
            name: "Gaming Beast",
            price: 1199,
            features: ["Intel i7 / AMD Ryzen 7", "32GB RAM", "1TB SSD", "RTX 3070", "Premium Support"],
            recommended: true,
        },
        {
            name: "Ultra Workstation",
            price: 1999,
            features: ["Intel i9 / AMD Ryzen 9", "64GB RAM", "2TB SSD", "RTX 4090", "Dedicated IT Support"],
        },
        {
            name: "Custom Build",
            price: 2499,
            features: ["Choose your CPU/GPU/RAM", "Up to 128GB RAM", "Multiple SSD/HDD", "Extreme Cooling", "Personalized Support"],
        },
    ]

    const comparisonFeatures = [
        "CPU", "RAM", "Storage", "Graphics Card", "Warranty", "Customer Support", "Pre-installed OS",
    ]

    const comparisonData = [
        {
            plan: "Starter PC",
            values: ["Intel i3 / Ryzen 3", "8GB", "256GB SSD", "Integrated", "1 Year", "Basic", "Windows 11 Home"],
        },
        {
            plan: "Office Pro",
            values: ["Intel i5 / Ryzen 5", "16GB", "512GB SSD", "GTX 1650", "2 Years", "Extended", "Windows 11 Pro"],
        },
        {
            plan: "Gaming Beast",
            values: ["Intel i7 / Ryzen 7", "32GB", "1TB SSD", "RTX 3070", "3 Years", "Premium", "Windows 11 Pro"],
        },
        {
            plan: "Ultra Workstation",
            values: ["Intel i9 / Ryzen 9", "64GB", "2TB SSD", "RTX 4090", "5 Years", "Dedicated", "Windows 11 Pro"],
        },
        {
            plan: "Custom Build",
            values: ["Custom Choice", "Up to 128GB", "Multiple Drives", "Custom GPU", "5+ Years", "Personalized", "Any OS"],
        },
    ]

    return (
        <div className="lg:mx-16 mx-auto px-6 py-20 mt-16">
            {/* HEADER */}
            <div className="text-center mb-16">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
                    Pricing Plans
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                    Choose the perfect PC solution for your needs. Compare our plans and features to make the right choice.
                </p>
            </div>

            {/* PLAN CARDS */}
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16">
                {plans.map((plan, idx) => (
                    <div
                        key={idx}
                        className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col justify-between ${plan.recommended ? 'border-4 border-blue-500' : ''
                            }`}
                    >
                        {plan.recommended && (
                            <div className="absolute -top-3 right-3 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                                Recommended
                            </div>
                        )}
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">{plan.name}</h2>
                        <p className="text-center text-blue-600 font-extrabold text-3xl mb-6">${plan.price}</p>
                        <ul className="space-y-3 mb-6">
                            {plan.features.map((feat, i) => (
                                <li key={i} className="flex items-center gap-2 text-gray-700">
                                    <FaCheck className="text-green-500" /> {feat}
                                </li>
                            ))}
                        </ul>
                        <button className="mt-auto bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-semibold">
                            Choose Plan
                        </button>
                    </div>
                ))}
            </div>

            {/* MODERN COMPARISON TABLE */}
            <div className="overflow-x-auto rounded-3xl shadow-2xl p-6 bg-gradient-to-r from-gray-50 via-white to-gray-50 mb-12">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">Compare Plans</h2>
                <table className="min-w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-xl">
                            <th className="px-4 py-3 rounded-tl-xl">Feature</th>
                            {plans.map((plan, idx) => (
                                <th
                                    key={idx}
                                    className={`px-4 py-3 text-center ${plan.recommended ? 'bg-blue-100 text-blue-700 font-semibold' : ''
                                        }`}
                                >
                                    {plan.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {comparisonFeatures.map((feature, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition">
                                <td className="px-4 py-3 font-semibold text-gray-800">{feature}</td>
                                {comparisonData.map((planData, j) => (
                                    <td
                                        key={j}
                                        className={`px-4 py-3 text-center text-gray-700 ${plans[j].recommended ? 'font-semibold text-blue-600' : ''
                                            }`}
                                    >
                                        {planData.values[i]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ADDITIONAL CONTENT */}
            <div className="text-center max-w-3xl mx-auto space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">Need a Custom PC?</h3>
                <p className="text-gray-700 text-lg">
                    Can't find the perfect plan? VertexPCSolutions offers fully custom builds tailored to your needs.
                    Choose your CPU, GPU, RAM, storage, and even cooling system. We’ll assemble and test your PC before delivery.
                </p>
                <p className="text-gray-700 text-lg">
                    All our plans include top-notch customer support and warranty options to give you peace of mind. Upgrade anytime, and get expert assistance whenever you need it.
                </p>
                <p className="text-gray-700 text-lg">
                    Join thousands of satisfied customers who trust VertexPCSolutions for high-performance computing solutions. Whether for gaming, office, or professional work, we have you covered.
                </p>
                <button className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition font-semibold">
                    Contact Us for Custom Build
                </button>
            </div>
        </div>
    )
}

export default Price
