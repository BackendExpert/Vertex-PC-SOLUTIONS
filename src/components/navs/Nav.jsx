import React, { useState } from 'react'
import navmenus from './navmenus'
import { FaComputer } from "react-icons/fa6"
import { FiMenu, FiArrowUpRight } from "react-icons/fi"

const Nav = () => {
    const [open, setOpen] = useState(false)

    return (
        <div className="fixed top-0 left-0 w-full z-50">
            <div className="bg-white/70 backdrop-blur-xl border-b border-black/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="h-20 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                                <FaComputer className="text-white w-6 h-6" />
                            </div>
                            <div className="leading-tight">
                                <p className="text-lg font-extrabold tracking-tight text-gray-900">
                                    Vertex
                                </p>
                                <p className="text-xs tracking-widest text-gray-500">
                                    PC SOLUTIONS
                                </p>
                            </div>
                        </div>

                        <div className="hidden lg:flex items-center gap-10">
                            {navmenus.map((data, index) => (
                                <a
                                    key={index}
                                    href={data.link}
                                    className="group flex items-center gap-1 text-gray-700 font-medium transition hover:text-black"
                                >
                                    <span>{data.name}</span>
                                    <FiArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all" />
                                </a>
                            ))}
                        </div>

                        <button
                            onClick={() => setOpen(true)}
                            className="lg:hidden w-11 h-11 rounded-xl bg-gray-900 text-white flex items-center justify-center"
                        >
                            <FiMenu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition ${open ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={() => setOpen(false)}
            />

            <div
                className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white transform transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="p-8 flex flex-col h-full">
                    <div className="mb-10">
                        <p className="text-2xl font-extrabold">Menu</p>
                    </div>

                    <div className="flex flex-col gap-6">
                        {navmenus.map((data, index) => (
                            <a
                                key={index}
                                href={data.link}
                                onClick={() => setOpen(false)}
                                className="text-xl font-semibold text-gray-800 hover:translate-x-2 transition-transform"
                            >
                                {data.name}
                            </a>
                        ))}
                    </div>

                    <div className="mt-auto text-sm text-gray-400">
                        © VertexPCSolutions
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Nav
