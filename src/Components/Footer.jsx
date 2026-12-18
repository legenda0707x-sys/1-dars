import React, { useState } from 'react'
import { FooterItems } from '../data'

const Footer = () => {
    return (
        <div className='mx-[20px] mt-[32px] mb-[32px] px-[16px] py-[10px] flex items-center justify-between bg-[#32363CB2] rounded-[12px]'>
            {FooterItems.map((item) => (
                <div
                    key={item.id}
                    className='flex-1 py-[6px] flex items-center flex-col gap-[4px] rounded-[8px] cursor-pointer duration-300 text-[#85827D] hover:text-white hover:bg-[#21242980]' >
                    <img className='h-[22px] w-[22px] object-contain' src={item.img} alt={item.title} />
                    <p className='font-medium text-[9px]'>{item.title}</p>
                </div>
            ))}
        </div>
    )
}

export default Footer