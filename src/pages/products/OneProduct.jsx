import React, { useState } from "react";
import { useParams } from "react-router-dom";
import dummyproducts from "./dummyproducts";
import { FaStar, FaCheck } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";

const OneProduct = () => {
    const { id } = useParams();
    const product = dummyproducts.find((p) => p.id === Number(id));
    const [image, setImage] = useState(product?.img);

    if (!product) {
        return <div className="p-20 text-center text-gray-500 text-xl">Product not found</div>;
    }

    const finalPrice =
        product.defaultPrice - (product.defaultPrice * product.discount) / 100;

    return (
        <div className="min-h-screen px-6 md:px-16 lg:px-24 py-12 mt-20">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                <div>
                    <div className="w-full h-[520px] flex items-center justify-center bg-gray-50 rounded-3xl shadow-md">
                        <img src={image} alt={product.name} className="max-h-[420px] object-contain" />
                    </div>

                    <div className="flex gap-4 mt-6">
                        {product.moreImages.map((m, i) => (
                            <button
                                key={i}
                                onClick={() => setImage(m.img)}
                                className={`w-20 h-20 rounded-xl flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition ${image === m.img ? "ring-2 ring-orange-500" : ""
                                    }`}
                            >
                                <img src={m.img} alt="" className="h-14 object-contain" />
                            </button>
                        ))}
                    </div>
                </div>


                <div className="flex flex-col gap-6">


                    <p className="text-sm uppercase tracking-widest text-gray-400">{product.tag}</p>
                    <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>


                    <div className="flex items-center gap-3 mt-2">
                        <div className="flex gap-1">
                            {Array.from({ length: product.stars }).map((_, i) => (
                                <FaStar key={i} className="text-yellow-400" />
                            ))}
                        </div>
                        <span className="text-gray-500 text-sm">{product.reviews} reviews</span>
                    </div>


                    <div className="flex items-baseline gap-3 mt-4">
                        <span className="text-3xl font-semibold text-orange-600">${finalPrice.toFixed(2)}</span>
                        <span className="text-gray-400 line-through">${product.defaultPrice}</span>
                    </div>


                    <div className="flex items-center gap-2 text-green-600 mt-2 font-medium">
                        <FaCheckCircle />
                        <span>{product.stock} in stock</span>
                    </div>


                    <div className="mt-4 ">
                        {product.features.map((f, i) => (
                            <p
                                key={i}
                                className="flex text-gray-500 py-1"
                            >
                                <FaCheck className="text-green-500" />
                                <p className="pl-2">{f.name}</p>
                            </p>
                        ))}
                    </div>



                    <button className="mt-8 w-full py-4 rounded-full bg-orange-500 text-white font-bold text-lg hover:bg-orange-600 transition">
                        Add to Cart
                    </button>

                </div>
            </div>

            <div className="py-8 flex">
                <div className="bg-gray-50 p-4 rounded-lg w-1/2 mr-2">
                    <h1 className="mb-2 font-semibold">Prodcut Description</h1>
                    <div className="mb-4 p-4">
                        {
                            product.specifications.map((data, index) => {
                                return (
                                    <div className="" key={index}>
                                        {data.name}
                                    </div>
                                )
                            })
                        }
                    </div>
                    <p className="text-gray-600">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium soluta sequi architecto ipsa incidunt possimus aspernatur consequatur accusantium debitis eveniet eos natus culpa illum vitae ad numquam, omnis sit maxime.
                        Nobis unde, culpa nisi nihil quidem porro explicabo quis ducimus iusto veniam cupiditate iure sequi ut aperiam dolorem in illo ratione. Voluptas placeat, perspiciatis rerum magni recusandae corporis. Explicabo, magni.
                    </p>
                </div>
                <div className="w-1/2 ml-2 bg-gray-50 rounded-lg p-4">
                    <h1 className="mb-2 font-semibold">Comments</h1>
                    
                    <div className="">
                        {product.comments.map((comment, comindex) => {
                            return (
                                <div className="bg-white my-3 p-4 rounded-lg shadow" key={comment.id}>
                                    <h1 className="font-semibold">{comment.user}</h1>
                                    <p className="text-gray-500">
                                        {comment.comment}
                                    </p>
                                    <div className="flex justify-between pt-4 text-sm">
                                        <p className="">Ratings: {comment.rating}</p>
                                        <p className="">{comment.date}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OneProduct;
