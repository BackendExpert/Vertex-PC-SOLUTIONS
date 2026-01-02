import React from 'react'
import headset from '../../assets/headset.png'
import ps5 from '../../assets/ps5.png'
import laptop from '../../assets/laptop.png'
import computer from '../../assets/pc.png'
import processor from '../../assets/processor.png'
import { FaStar } from 'react-icons/fa6'


const BestSales = () => {
    const items = [
        {
            name: "HP ProBook 4 G1i 16 – Ultra 5",
            tag: "laptop",
            starts: 4,
            review: 0,
            price: 2500.00,
            img: laptop
        },
        {
            name: "CORE I5 2ND GEN USED GAMING PC – GTX 650 1GB VGA",
            tag: "computer",
            starts: 5,
            review: 10,
            price: 420.00,
            img: computer
        },
        {
            name: "Amd Ryzen 5 3400G Processor",
            tag: "processor",
            starts: 1,
            review: 6,
            price: 750.00,
            img: processor
        },
        {
            name: "PlayStation 5 DualSense™ Charging Station – PlayStation 5",
            tag: "playstation",
            starts: 2,
            review: 50,
            price: 998.00,
            img: ps5
        },
        {
            name: "Jedel Gaming Headset",
            tag: "headset",
            starts: 3,
            review: 130,
            price: 250.00,
            img: headset
        },
    ]
    return (
        <div className='lg:mx-16 mx-auto px-6 py-12'>
            <div className="flex justfy-between">
                <div className="">
                    <h1 className="uppercase font-semibold text-2xl">best sales</h1>
                </div>
            </div>

            <div className="mt-8">
                <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-5">
                    {
                        items.map((data, index) => {
                            return (
                                <div className="border border-gray-200 rounded" key={index}>
                                    <div className="flex justify-center item-center py-4 px-8">
                                        <img src={data.img} alt="" className='h-60 w-auto' />
                                    </div>

                                    <div className="p-4">
                                        <p className="uppercase text-gray-400 font-semibold ">{data.tag}</p>
                                        <h1 className="mt-2 font-semibold">
                                            {data.name}
                                        </h1>

                                        <div className="flex mt-4">
                                            <div className="flex gap-1 mt-2">
                                                {
                                                    Array.from({ length: data.starts }).map((_, i) => (
                                                        <FaStar key={i} className="text-yellow-400" />
                                                    ))
                                                }
                                            </div>
                                            <div className="mt-1 ml-4">
                                                {data.review} reviews
                                            </div>
                                        </div>

                                        <div className="mt-4 font-semibold text-xl">
                                            $ {data.price}.00
                                        </div>
                                    </div>

                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default BestSales