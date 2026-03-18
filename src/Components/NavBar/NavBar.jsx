import React from 'react';
import Link from './Link';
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
    return (
        <nav>
            <ul className='flex '>
                {
                    navigationData.map((rout)=><Link key={rout.id} rout={rout}></Link>)
                }
            </ul>


            {/* <ul className='flex'>
                {
                    navigationData.map((rout) => <li className='mr-10'><a href={rout.path}></a>{rout.name}</li>)
                }
            </ul> */}
        </nav>
    );
};

export default NavBar;