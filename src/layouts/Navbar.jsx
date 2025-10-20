import React from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
const Navbar = () => {
    const count = useSelector(state => state.count);
    return (
        <div className='container sticky z-50 p-4 mx-auto border border-white rounded-full shadow-lg top-5 backdrop-blur-md bg-white/5'>
            <ul className='flex justify-center gap-8 text-lg font-semibold text-white'>
                <li>
                    {/* <a href="/" className='text-black transition-colors duration-300 hover:text-yellow-300'>Home</a>
                     */}
                    <NavLink to="/" className={({ isActive }) => `${isActive ? 'text-blue-600' : 'text-black'} `} >Home</NavLink>
                </li>
                <li>
                    <NavLink to="/post" className={({ isActive }) => `${isActive ? 'text-blue-600' : 'text-black'} `} >post</NavLink>
                </li>
                <li>
                    <NavLink to="/about" className={({ isActive }) => `${isActive ? 'text-blue-600' : 'text-black'} `} >About</NavLink>
                </li>
                <li>
                    <a href="/contact" className='text-black transition-colors duration-300 hover:text-yellow-300'>Contact</a>
                </li>

                <li className='relative text-black transition-colors duration-300 hover:text-yellow-300'>
                    Giỏ hàng
                    <span className='absolute px-2 text-sm font-bold text-white bg-red-500 rounded-full -top-3 -right-4'>
                        {count}
                    </span>
                </li>
            </ul>
        </div>
    );
};

export default Navbar;
