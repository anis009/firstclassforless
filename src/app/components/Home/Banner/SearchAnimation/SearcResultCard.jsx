import Image from "next/image";
import React, { useEffect } from "react";

const SearchResultCard = ({ data, index, onClick }) => {

  const {
    // src,
    // title,
    // discountPrice,
    // prevPrice,
    selected,
    airlineLogo,
    airlineName
  } = data

  const {
    currency,
    base,
    total,
    discountTotal,
    grandTotal
  } = data.price

  useEffect(() => { 
    // console.log('selected: ', selected)
  }, [])
  
  
  return (
    <div
      className={`result-card-${index} h-full flex flex-col mx-2 p-2 pb-4 cursor-pointer text-center select-none border ${selected === true ? ' border-primaryColor ' : ' border-transparent '} rounded-md`}
      key={index}
      onClick={onClick}
    >
      <div className="logo-container flex justify-center">
        <Image className="inline  w-auto"
          src={airlineLogo}
          width={150}
          height={50}
          alt={'Airline Logo'}
        />
      </div>
      <div className="airline-name h-full">
        <p className="card-desc text-sm text-[#202020] my-2">{airlineName}</p>
      </div>
      <div className="airline-price h-full">
        <h3 className="text-xl sm:text-2xl text-[#202020] mt-4 my-2 font-bold">${discountTotal}*</h3>
        <h4 className="text-[#878A99] line-through font-semibold pb-4">${grandTotal}*</h4>
      </div>

      
    </div>
  );
};

export default SearchResultCard;


