import React, { useEffect, useState } from "react";
import offerImage from "../../assets/pc.png";

const Hero = () => {
    const [timeLeft, setTimeLeft] = useState({
        hours: "00",
        minutes: "00",
        seconds: "00",
    });

    useEffect(() => {
        const updateTimer = () => {
            const now = new Date();
            const deadline = new Date();
            deadline.setHours(23, 45, 0, 0);
            if (now > deadline) deadline.setDate(deadline.getDate() + 1);

            const diff = deadline - now;
            const hours = Math.floor((diff / 1000 / 60 / 60) % 24);
            const minutes = Math.floor((diff / 1000 / 60) % 60);
            const seconds = Math.floor((diff / 1000) % 60);

            setTimeLeft({
                hours: String(hours).padStart(2, "0"),
                minutes: String(minutes).padStart(2, "0"),
                seconds: String(seconds).padStart(2, "0"),
            });
        };

        const timer = setInterval(updateTimer, 1000);
        updateTimer();
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative overflow-hidden py-24 px-6 bg-gradient-to-b from-gray-50 to-white py-40">
            {/* Animated Floating Particles */}
            <div className="absolute -top-32 -left-32 w-80 h-80 bg-gradient-to-tr from-blue-300/30 to-purple-300/30 rounded-full blur-3xl animate-blob"></div>
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-br from-pink-200/30 to-indigo-300/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-white/5 rounded-full blur-2xl animate-spin-slow pointer-events-none"></div>

            <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                {/* LEFT CONTENT */}
                <div className="text-center md:text-left space-y-6">
                    <h2 className="text-sm md:text-lg font-semibold uppercase tracking-wider text-blue-500">
                        Limited Time Offer
                    </h2>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 animate-text-gradient">
                        Build Your Dream PC Today!
                    </h1>

                    <p className="text-gray-700 max-w-md mx-auto md:mx-0 text-base sm:text-lg">
                        Upgrade your gaming or workstation setup with our exclusive deals. Don’t miss out—offers end soon!
                    </p>

                    {/* Countdown */}
                    <div className="mt-8 flex justify-center md:justify-start gap-4 flex-wrap">
                        {["hours", "minutes", "seconds"].map((unit, idx) => (
                            <div
                                key={idx}
                                className="bg-white/30 backdrop-blur-md shadow-lg px-6 py-4 rounded-3xl ring-1 ring-gray-200 hover:scale-105 transition transform hover:-translate-y-2 hover:shadow-2xl duration-500"
                            >
                                <p className="text-3xl font-bold text-blue-500">{timeLeft[unit]}</p>
                                <p className="text-xs uppercase text-gray-400">
                                    {unit.charAt(0).toUpperCase() + unit.slice(1)}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <button className="mt-10 px-14 py-4 font-bold text-white rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 shadow-2xl hover:scale-110 hover:brightness-125 transition-transform duration-300 animate-pulse">
                        Grab Your PC Now
                    </button>
                </div>

                {/* RIGHT IMAGE */}
                <div className="relative flex justify-center md:justify-end mt-12 md:mt-0 perspective-1000">
                    <div className="w-72 sm:w-80 md:w-full max-w-md transform transition-transform duration-700 hover:rotate-y-12 hover:rotate-x-6 hover:scale-105">
                        <div className="overflow-hidden rounded-3xl">
                            <img
                                src={offerImage}
                                alt="Special Offer PC"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Tailwind Animations */}
            <style>
                {`
          @keyframes blob {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
          .animate-blob {
            animation: blob 8s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          .animate-spin-slow {
            animation: spin 60s linear infinite;
          }
          @keyframes text-gradient {
            0%,100%{background-position:0% 50%}
            50%{background-position:100% 50%}
          }
          .animate-text-gradient {
            background-size: 200% 200%;
            animation: text-gradient 6s ease infinite;
          }
        `}
            </style>
        </section>
    );
};

export default Hero;
