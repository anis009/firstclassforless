import React, { useEffect } from 'react';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
const NextButtonCustom = ({ nextRef, disabled, className = 'h-8 w-8' }) => {
  
  return (
    <div
      onClick={() => {
        // nextRef
        if (!disabled && nextRef?.current) {
          nextRef.current.click()
        }
        
      }}
      className={`next-btn absolute top-[calc(50%-20px)] right-[-8px] translate-y-[-50%] ${className} z-50 rotate-45 flex justify-center items-center ${disabled ? 'bg-[#D4D4D466] cursor-not-allowed' : 'bg-primaryColor cursor-pointer'} `}
    >
      <FaArrowRight color="white" className="rotate-minus-45 text-sm" />
    </div>
  );
};

export default NextButtonCustom