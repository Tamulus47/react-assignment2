import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-[#2c3e50] py-4">
            <div className="container mx-auto px-4 flex items-center justify-between">
                <NavLink to="/" className="text-white font-bold text-2xl">START FRAMEWORK</NavLink>

                <button className="text-white md:hidden focus:outline-none" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
                        )}
                    </svg>
                </button>

                <ul className={`md:flex md:items-center gap-6 text-white font-bold ${isOpen ? 'block mt-4' : 'hidden'} md:mt-0`}>
                    <li><NavLink to="/about" className={({ isActive }) => `block p-2 rounded-md ${isActive ? 'bg-teal-300' : ''}`}>ABOUT</NavLink></li>
                    <li><NavLink to="/portfolio" className={({ isActive }) => `block p-2 rounded-md ${isActive ? 'bg-teal-300' : ''}`}>PORTFOLIO</NavLink></li>
                    <li><NavLink to="/contact" className={({ isActive }) => `block p-2 rounded-md ${isActive ? 'bg-teal-300' : ''}`}>CONTACT</NavLink></li>
                </ul>
            </div>
        </nav>
    );
}