import React from 'react'

const Btnone = (props) => {
  return (
    <div>
        <button className='px-[5px] py-[26px] text-white bg-[#E5745D] my-[18px]'><span className='border-2 border-white px-[39px] py-[21px] '>{props.text}</span></button>
    </div>
  )
}

export default Btnone