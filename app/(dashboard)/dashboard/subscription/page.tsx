import React from 'react'
import CompSubscription from '../CompSubscription/CompSubscription'

export default function Subscription() {
  return (
    <div className='bg-[#ffffff] rounded-[12px] p-[18px]'>
      <h1  className='text-[1.5rem] text-[#004D49] dmSerif font-normal leading-[150%]'>Subscription request</h1>
      <div>
        <CompSubscription />
      </div>
    </div>
  )
}
