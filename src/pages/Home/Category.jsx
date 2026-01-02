import React from 'react'
import {
    FaDesktop,
    FaLaptop,
    FaKeyboard,
    FaHeadphones,
    FaPrint,
    FaMicrochip,
    FaTv,
    FaMemory,
    FaGamepad,
    FaBatteryFull,
    FaCamera,
    FaTabletScreenButton
} from 'react-icons/fa6'

const Category = () => {
    const catedata = [
        { name: "Desktop PCs", icon: FaDesktop, link: "#" },
        { name: "Laptops", icon: FaLaptop, link: "#" },
        { name: "Keyboards", icon: FaKeyboard, link: "#" },
        { name: "Headphones", icon: FaHeadphones, link: "#" },
        { name: "Printers", icon: FaPrint, link: "#" },
        { name: "Processors", icon: FaMicrochip, link: "#" },
        { name: "Monitors/TVs", icon: FaTv, link: "#" },
        { name: "RAM & Memory", icon: FaMemory, link: "#" },
        { name: "Gamepads & Controllers", icon: FaGamepad, link: "#" },
        { name: "Batteries & Power", icon: FaBatteryFull, link: "#" },
        { name: "Cameras & Accessories", icon: FaCamera, link: "#" },
        { name: "Tablets", icon: FaTabletScreenButton, link: "#" }
    ]
    return (
        <section className="py-24 bg-white">
            <div className="lg:mx-16 px-6">

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-2">
                    {catedata.map((data, index) => (
                        <a
                            key={index}
                            href={data.link}
                            className="group flex flex-col items-center text-center p-4 rounded-3xl bg-white border border-black/5 shadow-sm hover:shadow-xl transition"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition">
                                <data.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition" />
                            </div>

                            <p className="mt-6 text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition">
                                {data.name}
                            </p>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Category
