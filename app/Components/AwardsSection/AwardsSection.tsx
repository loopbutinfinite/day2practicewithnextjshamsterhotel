import React from 'react'

const AwardsSection = () => {
    return (
        <div className="bg-white grid grid-cols-2 grid-rows-1 mx-175 my-35">
            <img className='w-[369px] h-[425px] my-auto ms-20' src="/hamsterhomejpg.jpg"  alt="" />
            <div className='ms-[-100px]'>
                <h3 className="text-black text-3xl">Welcome to a hamster's paradise</h3>
                <br />
                <p className="text-black">Nestled in the heart of Cavia California, La Petite Maison is a luxury hotel designed for the small mammal with extravagance in mind. Escape to the warm comforts of stunning rooms, a relaxing spa, and a pool with a beach side view. <br /><br />Inspired by the warm beauty of the California Coast, we invite you to enjoy the rich accommodations along with our unmatched luxury. Discover the satisfaction of indulging in our quality rooms, and thank you for choosing La Petite Maison.</p>
                <br />
                <div className='grid grid-cols-3'>
                    <img src="/awardfinest.png" className="w-[200px] h-[153px]" alt="Finest Quality Award" />
                    <img src="/awardgenuine.png" className="w-[200px] h-[193px]" alt="Genuine Satisfaction Award" />
                    <img src="/awardsatisfaction.png" className="w-[200px] h-[175px]" alt="Satisfaction Award" />
                </div>
            </div>
        </div>
    )
}

export default AwardsSection