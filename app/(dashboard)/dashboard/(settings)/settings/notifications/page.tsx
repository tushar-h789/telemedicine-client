'use client'

import React from 'react'
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from 'react'

export default function Notifications() {
  const [isEmailNotifications, setIsEmailNotifications] = useState(false);
  const [isMoreActivity, setIsMoreActivity] = useState(false);

  return (
    <div className='inter'>
      <header className='border-b  border-[#DCE4E8] pb-[24px]'>
        <h2 className='lg:text-[24px] md:text-xl text-lg leading-[150%] dmSerif '>Notifications</h2>
        <p className='text-[14px]  leading-[160%] text-[#A4A4A4]'>Get notified what&apos;s happening right now. you can turn off at any time</p>
      </header>
      <div className='flex md:flex-row flex-col gap-8 mt-6'>
        <div className='flex flex-col gap-2'>
          <h5 className='text-[16px] leading-[160%] text-[#1E1E1E] font-medium'>Email Notifications</h5>
          <p className='text-[14px] leading-[160%] text-[#A4A4A4] md:max-w-[253px]'>Substance can send you email notifications for any new direct messages</p>
        </div>

        <div className='flex flex-col gap-6 w-[70%]'>
          <div className='flex gap-2 items-center'>
              <Switch className='bg-[#004D49] ' onCheckedChange={() => setIsEmailNotifications(prev => !prev)} />
            <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>{isEmailNotifications ? "On" : "Off"}</p>
          </div>
          <div className='flex gap-[10px]'>
            <span>
            <Checkbox className='data-[state=checked]:bg-[#004D49]  md:size-4.5 size-3.5 data-[state=checked]:text-white border border-[#004D49] ' />
            </span>
            <div>
              <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>All Reminders & Activity</p>
              <p className='text-[14px] leading-[160%] text-[#A4A4A4]'>Notify me all system activities and reminders that have been created</p>
            </div>
          </div>
          <div className='flex gap-[10px]'>
            <span><Checkbox className='data-[state=checked]:bg-[#004D49]  md:size-4.5 size-3.5 data-[state=checked]:text-white border border-[#004D49] ' /></span>
            <div>
              <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>Activity only</p>
              <p className='text-[14px] leading-[160%] text-[#A4A4A4]'>Only notify me we have the latest activity updates about increasing or decreasing data</p>
            </div>
          </div>
          <div className='flex gap-[10px]'>
            <span><Checkbox className='data-[state=checked]:bg-[#004D49]  md:size-4.5 size-3.5 data-[state=checked]:text-white border border-[#004D49] ' /></span>
            <div>
              <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>Important Reminder only</p>
              <p className='text-[14px] leading-[160%] text-[#A4A4A4]'>Only notify me all the reminders that have been made</p>
            </div>
          </div>
        </div>


      </div>
      {/* border added */}
      <div className='border-t-[1px] border-[#DCE4E8] my-6'></div>

    <div className='flex md:flex-row flex-col gap-8'>
      <div className='flex flex-col gap-2'>
          <h5 className='text-[16px] leading-[160%] text-[#1E1E1E] font-medium'>More Activity</h5>
          <p className='text-[14px] leading-[160%] text-[#A4A4A4] md:max-w-[253px]'>Substance can send you email notifications for any new direct messages</p>
        </div>
        <div className='flex flex-col gap-6 w-[70%]'>
          <div className='flex gap-2 items-center'>
              <Switch className='bg-[#004D49] ' onCheckedChange={() => setIsMoreActivity(prev => !prev)} />
            <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>{isMoreActivity ? "On" : "Off"}</p>
          </div>
          <div className='flex gap-[10px]'>
            <span>
            <Checkbox className='data-[state=checked]:bg-[#004D49]  md:size-4.5 size-3.5 data-[state=checked]:text-white border border-[#004D49] ' />
            </span>
            <div>
              <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>News and update Settings</p>
              <p className='text-[14px] leading-[160%] text-[#A4A4A4]'>The latest news about the latest features and software update settings</p>
            </div>
          </div>
          <div className='flex gap-[10px]'>
            <span><Checkbox className='data-[state=checked]:bg-[#004D49]  md:size-4.5 size-3.5 data-[state=checked]:text-white border border-[#004D49] ' /></span>
            <div>
              <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>Tips and Tutorials</p>
              <p className='text-[14px] leading-[160%] text-[#A4A4A4]'>Tips and tricks in order to increase your performance efficiency</p>
            </div>
          </div>
          <div className='flex gap-[10px]'>
            <span><Checkbox className='data-[state=checked]:bg-[#004D49]  md:size-4.5 size-3.5 data-[state=checked]:text-white border border-[#004D49] ' /></span>
            <div>
              <p className='md:text-[16px] text-[15px] leading-[160%] text-[#1E1E1E] font-medium'>Offer and Promotions</p>
              <p className='text-[14px] leading-[160%] text-[#A4A4A4]'>Promotions about software package prices and about the latest discounts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

