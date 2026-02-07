import React from 'react'
import { Menu, X, ChevronDown, Linkedin, User, UserCircle2Icon, Youtube } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const menu = [
        { name: "Home" },
        { name: "About" },
        { name: "Event" },
        { name: "Free Learning" },
        {
            name: "Certifications",
            dropdown: ["CompTIA", "EC-Council", "Systools"],
        },
        {
            name: "Courses",
            dropdown: ["Cyber Security", "Frontend", "Backend",],
        },
        { name: "Store" },
    ];
    const toggleDropdown = (index) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };
    return (
        <>
            <div className="max-w-5xl mx-auto relative flex items-center py-5">

                <img
                    src="/logo.png"
                    alt="logo"
                    className="absolute pl-45 md:pl-0 md:left-1/2 -translate-x-1/2 h-10"
                />
                <div className="ml-auto pr-3 md:pr-10 text-white flex items-center gap-4">
                    <UserCircle2Icon className="w-5 h-5 bg-[#0000FF]  rounded-full" />
                    <div className="flex items-center gap-2">
                        <span className="font-medium">Priya Rai</span>
                        <ChevronDown className="w-4 h-4" />
                    </div>
                    <Linkedin className="w-5 h-5 cursor-pointer bg-white text-black " />
                    <Youtube className="w-5 h-5 cursor-pointer bg-white text-black " />
                </div>


            </div>
            <header className="border-t-2 border-b-2 border-[#323539] sticky top-0 w-full z-50 bg-black backdrop-blur text-white">
                <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center lg:justify-center">
                    <ul className="hidden md:flex gap-10">
                        {menu.map((item, index) => (
                            <li key={index} className="relative font-bold text-[15px] group">

                                {!item.dropdown && (
                                    <button className="hover:text-blue-400">{item.name}</button>
                                )}

                                {item.dropdown && (
                                    <>
                                        <button className="flex items-center gap-1 hover:text-blue-400">
                                            {item.name}
                                            <ChevronDown
                                                size={18}
                                                className="transition-transform duration-300 group-hover:rotate-180"
                                            />
                                        </button>

                                        <div className="absolute left-0 top-8 w-40 bg-[#323539] border border-white/20 rounded-[5px] shadow-xl
                  opacity-0 invisible translate-y-3
                  group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                  transition-all duration-300">
                                            {item.dropdown.map((subItem, i) => (
                                                <p key={i} className="py-3 px-3 cursor-pointer hover:bg-black">
                                                    {subItem}
                                                </p>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                    <button
                        className="md:hidden"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X /> : <Menu />}
                    </button>
                </nav>
                {mobileOpen && (
                    <div className="md:hidden bg-black border-t border-[#323539] px-6 pb-6">
                        {menu.map((item, index) => (
                            <div key={index} className="py-3 border-b border-[#323539]">

                                {!item.dropdown && (
                                    <p className="font-semibold">{item.name}</p>
                                )}

                                {item.dropdown && (
                                    <>
                                        <button
                                            onClick={() => toggleDropdown(index)}
                                            className="flex items-center justify-between w-full font-semibold"
                                        >
                                            {item.name}
                                            <ChevronDown
                                                className={`transition ${openDropdown === index ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </button>

                                        {openDropdown === index && (
                                            <div className="mt-3 ml-3 space-y-2 text-gray-300">
                                                {item.dropdown.map((subItem, i) => (
                                                    <p key={i}>{subItem}</p>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </header>
        </>
    );
}
export default Navbar
