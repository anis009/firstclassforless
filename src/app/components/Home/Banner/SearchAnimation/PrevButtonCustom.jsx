import React, { useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
const PrevButtonCustom = ({ prevRef, disabled, className = 'h-8 w-8' }) => {
  
  return (
    <div className={`prev-btn absolute top-[calc(50%-20px)] translate-y-[-50%] ${className} z-50 rotate-45 ${disabled ? 'bg-[#D4D4D466] cursor-not-allowed' : 'bg-primaryColor cursor-pointer'} flex justify-center items-center`}
      onClick={() => {
        //prevRef
        if (!disabled && prevRef?.current) {
          prevRef.current.click()
        }
      }}
    >
      <FaArrowLeft color="white" className="rotate-minus-45 text-sm" />
    </div>
  );
};

export default PrevButtonCustom
