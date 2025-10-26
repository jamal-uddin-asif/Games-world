import React from 'react';
import Slider from './Slider';
import { useApps } from '../Hooks/useApps';
import AppCard from './AppCard';
const Apps = () => {
    const {apps} = useApps()
    console.log(apps)
    return (
        <div className='md:grid grid-cols-12 my-5 gap-3 '>

            <div className='lg:col-span-8 md:col-span-6'>
                <Slider></Slider>
            </div>
            <div className='p-3 h-[300px] overflow-scroll space-y-2 rounded-3xl border border-gray-600 lg:col-span-4 md:col-span-6 bg-linear-to-br from-[#4C0D27] via-[#320B28] to-[#4C0D27]'>
                <h1 className='text-2xl'>In library</h1>
                {
                    apps?.map(app=> <AppCard app={app}></AppCard>)
                }
            </div>
            
        </div>
    );
};

export default Apps;