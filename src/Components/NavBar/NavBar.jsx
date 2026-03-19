import React, { useState } from 'react';
import Link from './Link';
import { Circle, CircleX, Menu } from 'lucide-react';
const navigationData = [
    {
        id: 1,
        name: "Home",
        path: "/home"
    },
    {
        id: 2,
        name: "About",
        path: "/about"
    },
    {
        id: 3,
        name: "Services",
        path: "/services"
    },
    {
        id: 4,
        name: "Blog",
        path: "/blog"
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact"
    }
];

const NavBar = () => {
    const links = navigationData.map((rout) => <Link key={rout.id} rout={rout}></Link>)
    const [open,setOpen]=useState(false);
    return (
        <nav className='flex justify-between mx-10 mt-10'>
            <span className='flex gap-3' onClick={()=>setOpen(!open)}>
                {
                    open ? <CircleX className='md:hidden'></CircleX> : <Menu className='md:hidden'></Menu>
                }
                <ul className={`md:hidden absolute duration-1000 ${open ?"top-17":"-top-50"} `}>
                    {links}
                </ul>
                <h2>My Navbar</h2>
            </span>
            <ul className='md:flex hidden'>
                {
                    links
                }
            </ul>


            {/* <ul className='flex'>
                {
                    navigationData.map((rout) => <li className='mr-10'><a href={rout.path}></a>{rout.name}</li>)
                }
            </ul> */}
            <button className='btn'>Sing In</button>
        </nav>
    );
};

export default NavBar;