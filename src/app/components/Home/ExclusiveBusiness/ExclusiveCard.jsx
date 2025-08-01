import Image from "next/image";
import React from "react";

const ExclusiveCard = ({ data, index }) => {
  const backgroundImageCard = {
    backgroundImage: 'url("images/Home/ExclusiveBusiness/Paris.svg")',
    backgroundSize: "cover", // or other background properties as needed
    /* Add any other styles you want for the container here */
  };
  return (
    <div
      style={data?.bgImage}
      className={`exclusive-card-${index} col-span-1 relative h-[250px] sm:h-[350px] md:h-[400px] flex flex-col items-start justify-end mx-2.5 text-white rounded-md overflow-hidden`}
    >
      <div className="absolute top-4 right-4 w-auto z-20 rounded-sm bg-white px-2 sm:px-4 py-1 sm:py-2 flex flex-row items-center justify-center">
        <Image className="mr-2"
          src={"images/Home/ExclusiveBusiness/Percent.svg"}
          width={20}
          height={20}
          alt=""
        />
        <span className="text-primaryColor font-bold text-xs sm:text-[15px] leading-[18.29px] text-center">{data?.discountParcent}</span>
      </div>
      <div className="bottom-wrapper exclusive-gradient-bg w-full p-4 md:p-6">
        <h3 className="title font-bold text-lg sm:text-xl md:text-[30px] leading-[36.57px] mt-0 pt-0">{data?.title}</h3>
        <div className="h-[2px] w-[34px] bg-white my-2"></div>
        <p className="sub-title font-semibold text-xs sm:text-sm md:text-[16px] sm:leading-[33px]">{data?.subTitle}</p>
        <div className="usd mt-3">
          <span className="font-semibold sm:text-[22px] leading-[26.82px]">{data?.price}</span>{" "}
          <span className="font-semibold text-[13px] leading-[15.85px] hidden sm:inline">USD</span>
        </div>
      </div>

    </div>
  );
};

export default ExclusiveCard;
