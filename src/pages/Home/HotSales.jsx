import React from 'react'
import pcimg from '../../assets/pc.png'
import { FaFire } from 'react-icons/fa6'
import laptop from '../../assets/laptop.png'
import processor from '../../assets/processor.png'
import ps5 from '../../assets/ps5.png'

const HotSales = () => {
    return (
        <div className="lg:mx-16 mx-auto px-6 py-12">
            <div className="grid md:grid-cols-2 gap-4">

                {/* LEFT BIG CARD */}
                <div className="row-span-2 p-6 bg-gradient-to-br from-indigo-50 to-purple-100 rounded-2xl">
                    <div className="p-8">
                        <div className="text-center">
                            <p className="uppercase font-semibold text-sm text-indigo-600">
                                new arrivals
                            </p>

                            <h1 className="uppercase text-2xl mt-4 text-slate-800 font-bold">
                                powerful Intel Core Ultra
                            </h1>

                            <div className="mt-4">
                                <button className="text-white bg-indigo-600 px-6 py-2 rounded-full">
                                    shopnow
                                </button>
                            </div>

                            <div className="flex justify-center item center my-8">
                                <img src={pcimg} alt="" />
                            </div>
                        </div>
                    </div>
                </div>

                  <div className="p-6 bg-gradient-to-br from-orange-100 to-amber-50 rounded-2xl p-16">
                    <div className="lg:flex">
                        <div className="">
                            <FaFire className="fill-orange-600 h-10 w-10" />

                            <div className="uppercase pt-4 text-2xl font-semibold text-slate-800">
                                <p className="py-1">special deals</p>
                                <p className="">black friday sale</p>
                            </div>

                            <p className="pt-1 text-slate-700">
                                Up to{' '}
                                <span className="text-orange-600 font-semibold">
                                    50% Discout
                                </span>{' '}
                                no promocodes needed
                            </p>
                        </div>

                        <div className="mt-8 flex item-center justify-center">
                            <img src={laptop} alt="" />
                        </div>
                    </div>
                </div>


                <div className="">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex item-center justify-center bg-gradient-to-br from-emerald-200 to-emerald-100 rounded-2xl">
                            <img src={processor} alt="" className='p-16 w-auto'/>
                        </div>

                        <div className="flex item-center justify-center bg-gradient-to-br from-sky-200 to-sky-100 rounded-2xl">
                            <img src={ps5} alt="" className='p-16 w-auto'/>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default HotSales
