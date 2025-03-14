import React from 'react';

import { GoArrowUp } from "react-icons/go";

// Define the CardData interface
interface CardData {
    title: string;
    value: string;
    percentageChange?: string;
    updateValue: string;
    description: string;
    icon: React.ReactNode;
}

const HeaderCardComponent = ({ cardData, arrowIcon }: { cardData: CardData[], arrowIcon: boolean }) => {
    // Check if cardData is defined and has items

    return (
        <div>
           <div className="grid grid-cols-1 md:grid-cols-2  xl:grid-cols-4 gap-4 inter">
                    {cardData.map((card: CardData, index: number) => (
                        <div
                            key={index}
                            className="bg-white  rounded-[12px] md:px-5 px-2 py-[18px] flex flex-col  space-y-4  transition-all duration-300"
                        >
                            <div className="flex items-center justify-between ">
                                <h1 className='text-sm leading-[160%] text-[#6C7278]'>{card.title}</h1>
                                <div className='p-2 rounded-[4px] bg-[rgba(76,189,145,0.08)]'>
                                    <span>{card.icon}</span>
                                </div>
                            </div>
                            <div className="text-[#004D49] text-[32px] leading-[130%] dmSerif mb-5">
                                {card.value}
                            </div>
                            {card.percentageChange && (
                                <div className="text-green-500 text-sm">{card.percentageChange}</div>
                            )}
                            <p className=" text-sm font-[700] leading-[160%] flex items-center">
                                <span className='text-[#004D49] inline-flex items-center'>
                                    { arrowIcon &&  <GoArrowUp className='text-[#22CAAD] font-bold text-base' />}
                                    { (!arrowIcon && index === 0 ) && <GoArrowUp className='text-[#22CAAD] font-bold text-base' />} 
                                     {card.updateValue}</span>
                                <span className='text-[#ACB5BB] ml-1'>{card.description}</span>
                            </p>
                        </div>
                    ))}
                </div> 
        </div>
    );
};

export default HeaderCardComponent;