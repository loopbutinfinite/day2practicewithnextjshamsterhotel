import React from 'react'

const AmenitiesSection = () => {
    return (
        <div className='bg-[#000324]'>
            <div className='text-center pt-15 mb-25'>
                <h3 className='text-[35px]'>Amenities</h3>
                <p className='text-[16px]'>Here at La Petite Maison, we invite you to enjoy our services in hopes that you have the most relaxing stay we can provide.</p>
            </div>
            <div className='grid grid-cols-4 pb-35 gap-3 place-items-center'>
                <div>
                    <img className='w-[150px] h-[101px] ms-5' src="/24hour.png" alt="24hr Room Service Image" />
                    <p className='text-[20px] mt-6'>24 Hour Room Service</p>
                </div>
                <div>
                    <img className='w-[150px] h-[104px] ms-11' src="/breakfast.png" alt="Complimentary Breakfast Image" />
                    <p className='text-[20px] mt-6'>Complimentary Breakfast</p>
                </div>
                <div>
                    <img className='w-[100px] h-[105px] ms-3' src="/valet.png" alt="Valet Icon" />
                    <p className='text-[20px] mt-6'>Valet Parking</p>
                </div>
                <div>
                    <img className='w-[155px] h-[110px]' src="/pool.png" alt="Pool Icon" />
                    <p className='text-[20px] mt-6'>Beachside Pool</p>
                </div>
            </div>
        </div>
    )
}

export default AmenitiesSection