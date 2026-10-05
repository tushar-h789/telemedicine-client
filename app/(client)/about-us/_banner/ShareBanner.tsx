import React from 'react';
import banner from '@/public/aboutBanner.png'

interface ShareBannerProps {
  bannerImage?: string;
  title?: string;
  description?: string;
}

const ShareBanner = ({ 
  bannerImage = banner.src,
  title = "Empowering Your Journey with Expert Coaching",
  description = "Transform your life with personalized coaching services tailored to your unique goals and aspirations."
}: ShareBannerProps) => {
    return (
        <div className='mt-[20px] px-5 2xl:px-0'>
            <div className='max-w-[1849px] mx-auto lg:h-[476px] h-[300px] rounded-[12px]'
                style={{
                    background: `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 35.08%, rgba(0, 0, 0, 0.50) 77.71%)`,
                    backgroundImage:` url(${bannerImage})`,
                    backgroundColor: 'lightgray',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    width: '100%',
                    position: 'relative'
                }}
            > 
                {/* <Image src={banner} alt='banner' /> */}
                <div className='w-full flex flex-col justify-center items-center h-full px-2 md:px-0'>
                    <h1 className='text-white lg:text-[56px] md:text-[40px] text-[32px] leading-[120%] dmSerif text-center max-w-[887px]'>
                        {title}
                    </h1>
                    <p className='text-white mt-4 lg:text-2xl md:text-lg text-[16px] leading-[160%] max-w-[776px] text-center'>
                        {description}
                    </p>
                </div>
            </div>  
        </div>
    );
};

export default ShareBanner;