import React from 'react';

const Link = ({rout}) => {
    return (
        <li className='lg:mr-10  my-3 '>
            <a className='border p-1 rounded-md bg-gray-300 hover:bg-gray-500' href={rout.path}>{rout.name}</a>
        </li>
    );
};

export default Link;