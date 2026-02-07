import React from 'react'
import { Youtube, Linkedin, ArrowUp } from "lucide-react";

const Footer = () => {

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
    return (
        <footer className="bg-black text-white pt-20 pb-10">
            <div className="max-w-6xl mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    <div>
                        <img src="/logo.png" alt="logo" className="h-10 mb-4" />
                        <p className="text-sm text-[#979AA0]">
                            Global Cybersecurity Association
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-5 tracking-wide">
                            QUICK NAVIGATION
                        </h3>

                        <ul className="space-y-3 text-[#979AA0]">
                            <li className="hover:text-white cursor-pointer">Home</li>
                            <li className="hover:text-white cursor-pointer">About</li>
                            <li className="hover:text-white cursor-pointer">Membership</li>
                            <li className="hover:text-white cursor-pointer">Contact</li>
                            <li className="hover:text-white cursor-pointer">Terms and Conditions</li>
                            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                            <li className="hover:text-white cursor-pointer">Cancellation and Refund</li>
                            <li className="hover:text-white cursor-pointer">Shipping and Exchange</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-5 tracking-wide">
                            STAY CONNECTED
                        </h3>

                        <div className="space-y-3 text-[#979AA0]">
                            <div className="flex items-center gap-3 hover:text-white cursor-pointer">
                                <Youtube size={18} />
                                Youtube
                            </div>

                            <div className="flex items-center gap-3 hover:text-white cursor-pointer">
                                <Linkedin size={18} />
                                Linkedin
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-5 tracking-wide">
                            GET IN TOUCH
                        </h3>

                        <div className="space-y-3 text-[#979AA0]">
                            <p className="hover:text-white cursor-pointer">
                                team@gcaforum.com
                            </p>
                            <p>Phone No. +91 8910392803</p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center mt-16">
                    <button className="bg-[#0000FF] hover:bg-blue-800 transition p-4 rounded-full">
                        <ArrowUp onClick={scrollToTop} />
                    </button>
                </div>

                <p className="text-center text-gray-500 mt-6 text-sm">
                    © 2025 Global Cybersecurity Association. All Rights Reserved.
                </p>

            </div>
        </footer>
    );
}
export default Footer
