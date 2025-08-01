import React from 'react';

const SubscriptionSection = () => {
  return (
    <div className='subscription-section w-full relative container flex flex-col items-center justify-center bg-white border border-primaryColor rounded-md md:rounded-xl mx-auto lg:mx--5 pt-8 pb-6 lg:py-10 px-5 sm:px-0 text-center'>
      <div className='subscription-title text-lg lg:text-[30px] font-bold lg:font-extrabold text-sectionTitleColor'>
        Get $50 Voucher on Your Next Flight
      </div>
      <div className='subscription-subtitle text-sectionTitleColor text-sm lg:text-lg font-normal mt-3 sm:mt-6'>
        Don{"'"}t miss the latest FIRST CLASS FLIGHT FOR LESS insights.
      </div>
      <div className='subscription-form flex flex-col w-full sm:w-auto sm:flex-row items-center justify-between sm:space-x-3 mt-4 sm:mt-8 lg:mt-9 p-2.5 border border-[#E0E0E0] rounded-xl'>
        <input className='sm:ml-5 py-1 sm:py-2 lg:py-3 md:w-[300px] lg:w-[400px] xl:w-[500px] focus:outline-none bg-white text-xs sm:text-base ' type="email" placeholder='Enter your email address' />
        <button className='subscribe w-full md:w-[230px] text-xs sm:text-base lg:text-lg text-white bg-primaryColor px-6 lg:px-[72px] py-2 lg:py-2 mt-3 sm:mt-0 font-bold rounded-md'>Subscribe</button>
      </div>
      <div className='absolute left-1/2 top-[-12px] -translate-x-1/2 h-[130px] w-[90%] border-t border-l border-r border-primaryColor rounded-md -z-10'></div>
    </div>
  );
};

export default SubscriptionSection;