import React from 'react';

const userRating = ({ bgColor }: { bgColor: boolean }) => {
    return (
        <div className={`lg:py-[100px] md:py-[80px] py-[50px] ${bgColor ? 'bg-[#E6EDED]' : ''}`}>
            <div className='flex flex-col items-center  max-w-[1200px] mx-auto px-5  2xl:px-0'>
                <div className='flex flex-col lg:flex-row lg:gap-[87px] md:gap-[40px] gap-[20px] items-center'>
                    <div className='flex justify-center items-center dmSerif gap-[20px] md:gap-[40px] lg:gap-[69px]'>
                        <div className='flex flex-col items-center'>
                            <h1 className='text-[60px] lg:text-[100px] md:text-[60px] leading-[100%] text-[#004D49] flex items-center'>30k <span className='text-[48px] md:text-[72px] inter'>+</span></h1>
                            <p className='text-[16px] md:text-[18px] lg:text-2xl leading-[180%] inter text-[#06000F]'>Total User</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h2 className='text-[60px] lg:text-[100px] md:text-[60px] leading-[100%] text-[#004D49]'>4.9</h2>
                            <p className='text-[16px] md:text-[18px] lg:text-2xl leading-[180%] inter text-[#06000F]'>User Rating</p>
                        </div>
                    </div>
                    <p className='text-lg md:text-[24px] leading-[160%] inter text-[#58545E] text-center lg:text-left'>
                        Join 25,000+ Happy Clients Who Have Achieved Their Goals with Expert Coaching.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default userRating;