import React from 'react'

const ReserveSection = () => {
    return (
        <div className='bg-white'>
            <div className='bg-[#000324] my-25 mx-70'>
                <h3 className='text-[35px] text-center py-10'>Reserve a Room</h3>
                <div className='grid grid-cols-5 pb-15 place-items-center'>
                    <div className='text-[16px]'>
                        <p>Check-in</p>
                        <input className='bg-[#EBEDFC] w-[250px] h-[38px]' type="text" />
                    </div>
                    <div className='text-[16px]'>
                        <p>Check-out</p>
                        <input className='bg-[#EBEDFC] w-[250px] h-[38px]' type="text" />
                    </div>
                    <div className='text-[16px]'>
                        <p>Number of Guests</p>
                        <input className='bg-[#EBEDFC] w-[250px] h-[38px]' type="text" />
                    </div>
                    <div className='text-[16px]'>
                        <p>Room Type</p>
                        <input className='bg-[#EBEDFC] w-[250px] h-[38px]' type="text" />
                    </div>
                    <button className='bg-[#006EDB] text-white font-bold text-[20px] w-[200px] h-[45px] mt-3'>Check Availability</button>
                </div>
                <img className='w-[100%] h-[700px] bg-cover' src="/hamsterreserve.jpg" alt="" />
            </div>
        </div>
    )
}

export default ReserveSection