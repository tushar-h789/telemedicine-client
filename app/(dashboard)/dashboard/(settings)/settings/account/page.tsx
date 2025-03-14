'use client'
import React, { useState } from 'react'

const countries = [
  { code: 'US', name: 'United States' },
  { code: 'UK', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'IT', name: 'Italy' },
  { code: 'ES', name: 'Spain' },
  { code: 'JP', name: 'Japan' },
  { code: 'CN', name: 'China' },
] as const;

export default function Account() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className='inter'>
      <header className='border-b  border-[#DCE4E8] pb-[24px]'>
        <h2 className='lg:text-[24px] md:text-xl text-lg leading-[150%] dmSerif '>Account</h2>
        <p className='text-[14px] font-medium  leading-[160%] text-[#A4A4A4]'>Update your business persona</p>
      </header>
      <div>
        {/* Business Details */}
        <div className='flex flex-col  border-b border-[#DCE4E8] md:gap-6 gap-3 mt-6'>
          <h5 className='text-[16px] leading-[160%] text-[#1E1E1E] font-medium'>Business Details</h5>
          <div className='flex items-center md:gap-6 gap-4'>
            <p className='md:w-[56px] w-[40px] h-[40px] md:h-[56px] rounded-full flex items-center justify-center text-white lg:text-[24px] md:text-xl text-lg leading-[150%] font-medium bg-[#548885]'>Oh</p>
            <div className='flex md:gap-[14px] gap-2'>
              <button className='lg:px-[24px] md:text-base text-sm md:px-4 px-4 cursor-pointer lg:py-3 py-2 md:w-[148px] md:h-[50px] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[10px] font-medium'>
                Upload new
              </button>
              <button className='lg:px-[24px] md:text-base text-sm  md:px-4 px-4 cursor-pointer lg:py-3 py-2 md:w-[148px] md:h-[50px] border border-[#004D49] hover:bg-red-300 hover:text-white hover:border-red-300 text-[#004D49] rounded-[10px] font-medium'>
                Delete
              </button>
            </div>
          </div>

          <div className='flex md:flex-row flex-col md:gap-6 gap-3 md:pb-6 pb-6'>
            <div className="coolinput w-full">
              <label className="text " htmlFor="input">Hospital/ Medical name</label>
              <input className="input text-[#A4A4A4] md:text-base text-sm" name="input" placeholder="Rumah Sehat" type="text" />
            </div>
            <div className="coolinput w-full">
              <label className="text " htmlFor="input">Email Adress</label>
              <input type="email" className="input text-[#A4A4A4] md:text-base text-sm" name="input" placeholder="rumahsehat@gmail.go.id"  />
            </div>
          </div>        
        </div>
        {/* Contact Details */}
        <div className='flex flex-col md:gap-5 gap-3'>
          <h5 className='text-[16px] leading-[160%] text-[#1E1E1E] font-medium md:mt-6 mt-4'>Address</h5>
          <div className='md:flex md:flex-row flex-col md:gap-6 gap-3 md:pb-6 pb-2'>
            <div className="coolinput w-full relative">
              <label className="text" htmlFor="country">Country</label>
              <input 
                className="input cursor-pointer text-[#A4A4A4] md:text-base text-sm relative"
                name="country_display"
                placeholder="Select country"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsOpen(true)}
                type="text"
              />
              <input 
                type="hidden"
                name="country_code"
                value={selectedCountry}
              />
              <div className='absolute  right-2 top-[30%] translate-y-1/2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#A4A4A4" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              {isOpen && (
                <div className="absolute w-full mt-1 bg-white border border-[#DCE4E8] rounded-[10px] max-h-[200px] overflow-y-auto z-50">
                  {filteredCountries.map((country) => (
                    <div
                      key={country.code}
                      className="px-4 py-2 hover:bg-[#F5F5F5] cursor-pointer"
                      onClick={() => {
                        setSearchValue(country.name);
                        setSelectedCountry(country.code);
                        setIsOpen(false);
                      }}
                    >
                      {country.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="coolinput w-full">
              <label className="text " htmlFor="input">City</label>
              <input className="input text-[#A4A4A4] md:text-base text-sm" name="input" placeholder="Waterford" type="text" />
            </div>
          </div>        
          <div className='md:flex md:flex-row flex-col md:gap-6 gap-3 md:pb-6 pb-2'>
            <div className="coolinput w-full">
              <label className="text " htmlFor="input">Flat/Unit</label>
              <input className="input text-[#A4A4A4] md:text-base text-sm" name="input" placeholder="MI 48329" type="text" />
            </div>
            <div className="coolinput w-full">
              <label className="text " htmlFor="input">Street</label>
              <input className="input text-[#A4A4A4] md:text-base text-sm" name="input" placeholder="Wall Court Waterford" type="text" />
            </div>
          </div>        
          <div className='md:flex md:flex-row flex-col md:gap-6 gap-3 md:pb-6 pb-2'>
            <div className="coolinput w-full">
              <label className="text " htmlFor="input">Number</label>
              <input className="input text-[#A4A4A4] md:text-base text-sm" name="input" placeholder="MI 48329" type="text" />
            </div>
            <div className="coolinput w-full">
              <label className="text " htmlFor="input">Postcode</label>
              <input className="input text-[#A4A4A4] md:text-base text-sm" name="input" placeholder="Wall Court Waterford" type="text" />
            </div>
          </div>        
        </div>
      </div>
    </div>
  )
}
