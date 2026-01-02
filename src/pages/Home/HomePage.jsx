import React from 'react'
import Hero from './Hero'

import HotSales from './HotSales'
import BestSales from './BestSales'
import Reviews from './Reviews'
import Category from './Category'

const HomePage = () => {
    return (
        <div>
            <div className="">
                <Hero />
            </div>
            <div className="">
                <Category />
            </div>
            <div className="">
                <HotSales />
            </div>
            <div className="">
                <BestSales />
            </div>
            <div className="">
                <Reviews />
            </div>
        </div>
    )
}

export default HomePage