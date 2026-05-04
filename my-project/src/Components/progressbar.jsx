import React from 'react'

const progressbar = (props) => {
  return (
        <div className='w-[270px] h-[282px] shadow-2xl flex-col justify-center items-center'>
            <div className='border-[8px] rounded-full border-[#E5745D] w-[167px] h-[167px] flex items-center justify-center ml-[47px] mt-[30px]'>
              <h1 className='text-center font-Volk text-[#E5745D] text-[34px] font-[600] '>{props.amount}%</h1>
            </div>
            <h2 className='font-Volk font-[600] text-[24px] text-[#00413D] py-[26px] pl-[47px] '>{props.text}</h2>
        </div>
  )
}

export default progressbar