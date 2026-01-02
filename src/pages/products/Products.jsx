import React, { useState, useMemo } from "react";
import Hero from "./Hero";

import { FaStar, FaCheck } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import dummyproducts from "./dummyproducts";

const Products = () => {
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("best");

    const filteredProducts = useMemo(() => {
        let items = [...dummyproducts];

        // SEARCH
        if (search.trim()) {
            items = items.filter((p) =>
                p.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        // SORT
        if (sort === "low") {
            items.sort(
                (a, b) =>
                    (a.defaultPrice - (a.defaultPrice * a.discount) / 100) -
                    (b.defaultPrice - (b.defaultPrice * b.discount) / 100)
            );
        }

        if (sort === "high") {
            items.sort(
                (a, b) =>
                    (b.defaultPrice - (b.defaultPrice * b.discount) / 100) -
                    (a.defaultPrice - (a.defaultPrice * a.discount) / 100)
            );
        }

        return items;
    }, [search, sort]);

    return (
        <div className=" min-h-screen">
            <Hero />

            <div className="px-6 sm:px-10 lg:px-16 py-16">
                {/* HEADER */}
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-10">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Products
                    </h2>

                    {/* CONTROLS */}
                    <div className="flex gap-3">
                        {/* SEARCH */}
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="px-4 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-orange-500"
                        />

                        {/* SORT */}
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-orange-500"
                        >
                            <option value="best">Best match</option>
                            <option value="low">Lowest price</option>
                            <option value="high">Highest price</option>
                        </select>
                    </div>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-10">
                    {filteredProducts.map((p) => {
                        const finalPrice =
                            p.defaultPrice - (p.defaultPrice * p.discount) / 100;

                        return (
                            <div
                                key={p.id}
                                className="bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition"
                            >
                                {/* IMAGE */}
                                <div className="relative bg-gray-50 px-4 py-6">
                                    <img
                                        src={p.img}
                                        alt={p.name}
                                        className="w-full h-40 object-contain"
                                    />
                                    <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                                        -{p.discount}%
                                    </span>
                                </div>

                                {/* CONTENT */}
                                <div className="px-4 py-5">
                                    <p className="text-xs text-gray-500 uppercase">
                                        {p.tag}
                                    </p>

                                    <h3 className="text-sm font-semibold text-gray-800 mt-1 leading-snug">
                                        {p.name}
                                    </h3>

                                    {/* RATING */}
                                    <div className="flex items-center gap-1 mt-2">
                                        {Array.from({ length: p.stars }).map((_, i) => (
                                            <FaStar
                                                key={i}
                                                className="text-yellow-400 text-xs"
                                            />
                                        ))}
                                        <span className="text-xs text-gray-500">
                                            ({p.reviews})
                                        </span>
                                    </div>

                                    {/* PRICE */}
                                    <div className="mt-3">
                                        <span className="text-lg font-bold text-red-600">
                                            ${finalPrice.toFixed(2)}
                                        </span>
                                        <span className="text-xs text-gray-400 line-through ml-2">
                                            ${p.defaultPrice}
                                        </span>
                                    </div>

                                    {/* STOCK */}
                                    <div className="flex items-center gap-1 text-green-600 text-xs mt-2">
                                        <FaCheckCircle />
                                        <span>{p.stock} in stock</span>
                                    </div>

                                    {/* FEATURES */}
                                    <div className="mt-4 space-y-1.5">
                                        {p.features.map((f, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-2 text-xs text-gray-600"
                                            >
                                                <FaCheck className="text-green-500" />
                                                <span>{f.name}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <a href={`/product-view/${p.id}`}>
                                        <button className="mt-5 w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded">
                                            View Product
                                        </button>
                                    </a>
                                </div>
                            </div>
                        );
                    })}

                    {/* NO RESULTS */}
                    {filteredProducts.length === 0 && (
                        <p className="col-span-full text-center text-gray-500">
                            No products found
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
