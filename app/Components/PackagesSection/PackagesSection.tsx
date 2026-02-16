import React from 'react'

const PackagesSection = () => {
  return (
    <div>
        <h1 className='text-center text-6xl text-black mt-25 mb-10'>Packages</h1>
        <div className='grid place-items-center mx-200'>
            <div className='grid grid-cols-2 gap-5'>
                <img className='w-[561px] h-[234px]' src="/hamsterwedding.jpg" alt="Hamster Wedding Package Image" />
                <div>
                    <h3 className='text-black text-3xl mb-1'>Beach Wedding Package</h3>
                    <p className='text-[#1F51A8] text-xl mb-2'>Starting US $1,500.00</p>
                    <p className='text-black'>Feel the warmth of the beach as the flames in your hearts ignite during our romantic beach side wedding. All wedding packages include catering, an open bar, and one tier wedding cake (9" Vanilla standard cake). A private dinner for your closets family members and friends will be provided after the ceremony.</p>
                </div>
            </div>
            <div className='grid grid-cols-2 gap-5'>
                <div>
                    <h3 className='text-3xl text-black mt-5 mb-2'>Full Bloom Package</h3>
                    <p className='text-[#1F51A8] text-xl mb-2'>Starting US $1,000.00</p>
                    <p className='text-black'>Enjoy the shade of our cherry trees as you join us during our spring time celebration. We invite you to our orchards for cherry, strawberry, and apple picking that is open all day. We end each evening with fresh, vegetable centric dinners along with a live show from local musicians.</p>
                </div>
                <img className='w-[561px] h-[234px] mt-2' src="/hamsterspring.jpg" alt="Full Bloom Package Image" />
            </div>
            <div className='grid grid-cols-2 gap-5 mt-2 mb-20'>
                <img className='w-[561px] h-[234px]' src="/hamstercheese.jpg" alt="Cheese and Seed Tour Package" />
                <div>
                    <h3 className='text-black text-3xl mt-5 mb-2'>Cheese and See Tour Package</h3>
                    <p className='text-[#1F51A8] text-xl mb-2'>Starting US $1,200.00</p>
                    <p className='text-black'>Immerse yourself in the flavors of Cavia with our Cheese and Seed tour. We consulted with connoisseurs from around the globe to bring you the best flavors that nature has to offer, and create our cheeses right here at our local creamery. Cheese and seeds are served all day and nightly spa treatment is provided after dinner.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PackagesSection