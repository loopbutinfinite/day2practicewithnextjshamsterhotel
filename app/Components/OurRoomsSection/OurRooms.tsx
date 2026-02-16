import { Button, Card } from 'flowbite-react'
import React from 'react'

const OurRooms = () => {
    return (
        <div className='bg-[#000324]'>
            <h1 className='text-[45px] text-white text-center my-10 pt-10'>Our Rooms</h1>
            <div className='grid grid-cols-3 gap-3 pb-20 place-items-center'>
                <Card className="max-w-sm">
                    <img src="./room1.jpg" alt="Queen Room Image" />
                    <h5 className="text-2xl font-bold tracking-tight text-white">
                        Queen Room
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        850 SQ FT room with city view
                    </p>
                    <ul>
                        <li>One queen size bed</li>
                        <li>Seed Bar,fireplace and large balcony</li>
                        <li>Small kitchen with a refrigerator and stove</li>
                    </ul>
                    <Button className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white hover:bg-gradient-to-br focus:ring-blue-300 dark:focus:ring-blue-800">
                        Reserve
                    </Button>
                </Card>
                <Card className="max-w-sm">
                    <img src="./room2.jpg" alt="King Room Image" />
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        King Room
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        950 SQ FT room with beach view
                    </p>
                    <ul>
                        <li>One king size bed</li>
                        <li>Seed Bar,fireplace,and large balcony</li>
                        <li>Small kitchen with a refrigerator and stove</li>
                    </ul>
                    <Button className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white hover:bg-gradient-to-br focus:ring-blue-300 dark:focus:ring-blue-800">
                        Reserve
                    </Button>
                </Card>
                <Card className="max-w-sm">
                    <img src="/room3.jpg" alt="Beach Side Suite Image" />
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Beach Side Suite
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        1500 SQ FT Suite with beach view
                    </p>
                    <ul>
                        <li>One California king size bed</li>
                        <li>Second room with fireplace, hot tub, and balcony</li>
                        <li>Seed Bar and coffee station</li>
                        <li>Full kitchen with a refrigerator,stove,and island</li>
                    </ul>
                    <Button className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white hover:bg-gradient-to-br focus:ring-blue-300 dark:focus:ring-blue-800">
                        Reserve
                    </Button>
                </Card>
            </div>
        </div>
    )
}

export default OurRooms