import Image from 'next/image';
import React from 'react';

const Copyright = () => {
  return (
    <div className='copyright-wrapper max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto pb-10'>
      <div className='copyright px-16 mx-auto bg-primaryColor rounded-md flex flex-col lg:flex-row items-center justify-between pt-5 pb-4 lg:py-9 mb--[102px] lg:mt-16'>
        <div className='copyright-text capitalize font-Montserrat font-[600] text-base lg:text-lg text-sectionTitleColor text-center lg:text-left'>
          © 2023 FIRST CLASS FLIGHT FOR LESS Limited. All rights reserved.
        </div>
        <div className='copyright-logo mt-3 lg:mt-0'>
          <Image src={'images/Footer/Copyright-Logo.svg'} width={190} height={43} alt={'FCFL Logo'} />
        </div>
      </div>
    </div>
  );
};

export default Copyright;