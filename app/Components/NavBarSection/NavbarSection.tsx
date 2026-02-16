import { Navbar, NavbarCollapse, NavbarLink, NavbarToggle } from 'flowbite-react/components/Navbar'
import React from 'react'

const NavbarSection = () => {
    return (
        <Navbar fluid rounded className="grid w-screen justify-center">
            <div className="flex md:order-2">
                <NavbarToggle />
            </div>
            <NavbarCollapse className="my-3">
                <div className='grid place-items-end text-[20px]'>
                <NavbarLink href="#">Overview</NavbarLink>
                </div>
                <div className='grid place-items-end text-[20px]'>
                <NavbarLink href="#">Rooms</NavbarLink>
                </div>
                <div className='grid place-items-end text-[20px]'>
                <NavbarLink href="#">Packages</NavbarLink>
                </div>
                <img src="/Logo.png" width={80} height={80} alt="" />
                <div className='grid place-items-end text-[20px]'>
                <NavbarLink href="#">Amenities</NavbarLink>
                </div>
                <div className='grid place-items-end text-[20px]'>
                <NavbarLink href="#">Contact</NavbarLink>
                </div>
                <div className='grid place-items-end text-[20px]'>
                <NavbarLink href="#">Reserve</NavbarLink>
                </div>
            </NavbarCollapse>
        </Navbar>
    )
}

export default NavbarSection