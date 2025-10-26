import { Download } from 'lucide-react';
import React from 'react';

const AppCard = ({app}) => {
    const {Name, photoURL, subCategory, size} = app
    return (
        <div className='flex justify-between items-center'>
            <div className='flex space-x-2 items-center'>
                <img  className='w-13' src={photoURL} alt="" />
                <div className='space-x-3'>
                    <h1>{Name}</h1> 
                    <span className='text-sm text-green-500 font-bold'>{size}</span>
                    <span className='text-sm text-gray-400'>{subCategory}</span>
                </div>
            </div>
            <div>
                <Download color='green'  />
            </div>
        </div>
    );
};

export default AppCard;