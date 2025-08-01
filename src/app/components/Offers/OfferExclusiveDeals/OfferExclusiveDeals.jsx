import React, { useState } from "react";
import ExclusiveOfferTabs from "../ExcluSiveOfferTabs/ExclusiveOfferTabs";
import ExclusiveCard from "../../Home/ExclusiveBusiness/ExclusiveCard";
import { exclusiveBusinessData } from "../../Home/ExclusiveBusiness/ExclusiveBusinessData";

const OfferExclusiveDeals = () => {
  const [isFirstClassTab, setIsFirstClassTab] = useState(true);
  const [isBusinessClassTab, setIsBusinessClassTab] = useState(false);
  const handleFirstClassTabClick = () => {
    setIsFirstClassTab(true);
    setIsBusinessClassTab(false);
  };
  const handleBusinessClassTabClick = () => {
    setIsFirstClassTab(false);
    setIsBusinessClassTab(true);
  };
  return (
    <div className="offer-exclusive-deals-wrapper mt-10">
      <div className="offer-exclusive-deals max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto">
        <h3 className="title text-center capitalize text-[22px] md:text-[30px] lg:text-[50px] font-Montserrat text-sectionTitleColor font-bold">
          Exclusive Business Class Deals
        </h3>
        <p className="mt-4 lg:mt-7 text-center lg:text-[22px] font-Montserrat capitalize text-sectionSubTitleColor font-normal">
        Save 20-50% On Business Class Travel
        </p>
        <div className="exclusive-tab-container flex flex-row items-center justify-center">
          <div className="exclusive-tabs  mx-auto  inline-flex flex-row items-center justify-center w-auto mt-8 lg:mt-12 px-1.5 py-1.5 border border-sectionTitleColor border-opacity-20 bg-white rounded-md ">
            {isFirstClassTab && (
              <div
                onClick={handleFirstClassTabClick}
                className="first-class-tab bg-exclusiveActiveTab px-5 lg:px-20 py-2 lg:py-3 text-sm font-Montserrat font-semibold rounded-sm cursor-pointer"
              >
                First Class
              </div>
            )}
            {!isFirstClassTab && (
              <div
                onClick={handleFirstClassTabClick}
                className="first-class-tab bg-white px-5 lg:px-20 py-2 lg:py-3 text-sm font-Montserrat font-semibold rounded-sm cursor-pointer"
              >
                First Class
              </div>
            )}

            {isBusinessClassTab && (
              <div
                onClick={handleBusinessClassTabClick}
                className="business-class-tab bg-exclusiveActiveTab px-5 lg:px-20 py-2 lg:py-3 text-sm font-Montserrat font-semibold rounded-sm cursor-pointer"
              >
                Business Class
              </div>
            )}
            {!isBusinessClassTab && (
              <div
                onClick={handleBusinessClassTabClick}
                className="business-class-tab bg-white px-5 lg:px-20 py-2 lg:py-3 text-sm font-Montserrat font-semibold rounded-sm cursor-pointer"
              >
                Business Class
              </div>
            )}
          </div>
        </div>
        <ExclusiveOfferTabs />
        <div className="relative exclusive-grid-card grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-y-5 mt-14">
          {exclusiveBusinessData?.map((data, index) => (
            <ExclusiveCard key={index} data={data} index={index} />
          ))}
        </div>
        <div className="show-all-wrapper flex flex-row items-center justify-center mt-10">
          <div className="show-all px-[34px] py-1 lg:py-2 text-sectionTitleColor border-sectionTitleColor font-medium text-lg lg:text-xl rounded-md border cursor-pointer hover:bg-sectionTitleColor hover:text-white transition-all">
            Show All
          </div>
        </div>
        <div className="h-[1px] w-full lg:w-[50%] mt-10 mx-auto bg-[#001B4C80]">

        </div>
      </div>
    </div>
  );
};
export default OfferExclusiveDeals;
