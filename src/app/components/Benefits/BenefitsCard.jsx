import React from 'react'

const BenefitsCard = (props) => {
  return (
    <div className={` flex px-2 md:px-5 py-3 justify-center items-center `}>

      <div className="benefitImage  flex-2 p-2 h-full w-[100px] md:w-[120px] lg:w-[140px]">
        <img src={props.img} className='w-[300px]  lg:w-full lg:h-full ' />
      </div>
      <div className="about w-full flex-4  text-wrap  break-keep m-2 pl-2 bg-pur ">
        <h5 className='text-[14px] lg:text-[18px]  font-semibold leading-[35px] text-[#001B4C]'>{props.title}</h5>
        <p className='text-[14px] font-normal leading-[25px] text-[#001B4C] mt-1'>{props.description}</p>
      </div>
    </div>
  )
}

export default BenefitsCard