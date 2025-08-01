import React from "react";
import Image from "next/image";
import { useState } from "react";

import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
const slides = [
  {
    url: "/images/Services/services1.png",
    prize: "1,245",
    offers: "40-60",
    offer_durations: "Amazing Flight Offer of the Week",
    locations: "Dubai",
    locations_description: "Dubai Business class flight",
  },
  {
    url: "/images/Services/services1.png",
    prize: "2,342",
    offers: "50-60",
    offer_durations: "Amazing Flight Offer of the Month",
    locations: "America",
    locations_description: "America business class Flight",
  },
  {
    url: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2762&q=80",
    prize: "3,124",
    offers: "20-40",
    offer_durations: "Amazing Flight Offer of the this days",
    locations: "Cox'z Bazar",
    locations_description: "Cox's bazar Business class flight",
  },
];

const OfferHeroSlider = () => {
  let [current, setCurrent] = useState(0);

  let previousSlide = () => {
    if (current === 0) setCurrent(slides.length - 1);
    else setCurrent(current - 1);
  };

  let nextSlide = () => {
    if (current === slides.length - 1) setCurrent(0);
    else setCurrent(current + 1);
  };
  let handleIndicator = (index) => {
    setCurrent(index);
  };
  return (
    <div
      className=" mx-auto overflow-hidden rounded-lg select-none"
      style={{
        background:
          "linear-gradient(to bottom, #ffffff 0%, #ffffff 33.33%, #f7ba001a 33.33%, #f7ba001a 100%)",
      }}
    >
      <div className="mx-auto flex flex-col ml-6 lg:mb-4 lg:flex-row   ">
        <div className="card-slider  flex-1 lg:px-5 lg:mb-12  mr-6   lg:w-5/6 mx-auto ">
          <div className="sliders relative ">
            <div className="card-slider-offer w-[150px] sm:w-[180px] md:w-[160px] lg:w-[180px] h-[40px] md:h-[50px] bg-[#F7BA00] -left-4  lg:py-6   rounded-sm top-14  absolute z-10 flex flew-row gap-3 items-center justify-center">
              <img src={"/images/Offers/flower.svg"} />{" "}
              <h3 className="font-bold text-sm lg:text-lg leading-7">
                {slides[current].offers}% Off
              </h3>
            </div>
            <div className="vector w-[20px] sm:w-[23px] md:w-[27px]  h-[20px] sm:h-[23px] md:h-[27px] relative rotate-45 -left-[10px] top-[85px] md:top-[90px]  bg-black "></div>
            {/* <Slider slides={slider} /> */}
            {/* slider start  */}
            <div className="overflow-hidden lg:h-[430px]   relative rounded   ">
              <div
                className={`flex transition ease-out duration-40 w-full h-full rounded`}
                style={{
                  transform: `translateX(-${current * 100}%)`,
                }}
              >
                {slides.map((s, idx) => {
                  return (
                    <img
                      key={idx}
                      src={s.url}
                      className="flex-none w-full h-full object-cover"
                    />
                  );
                })}
              </div>

              <div className="absolute top-10 sm:top-10 -right-6 md:right-0 sm:-right-4 lg:right-0   px-10 text-3xl  flex justify-items-stretch ">
                <div
                  className={`w-[30px] h-[30px] sm:w-[30px] sm:h-[30px] lg:w-[40px] lg:h-[40px] mr-3 ${
                    current == 0
                      ? "bg-[#d4d4d466]  pointer-events-none "
                      : "bg-[#F7BA00] cursor-pointer"
                  } rotate-45 flex justify-center items-center`}
                >
                  <LuArrowLeft
                    onClick={previousSlide}
                    className={`-rotate-45  text-white  text-xl`}
                  />
                </div>
                <div
                  className={`w-[30px] h-[30px] sm:w-[30px] sm:h-[30px] lg:w-[40px] lg:h-[40px] ml-3 ${
                    current == slides.length - 1
                      ? "bg-[#d4d4d466] pointer-events-none"
                      : "bg-[#F7BA00] cursor-pointer"
                  } rotate-45 flex justify-center items-center`}
                >
                  <LuArrowRight
                    onClick={nextSlide}
                    className={`-rotate-45  text-white text-xl`}
                  />
                </div>
              </div>
            </div>
            {/* slider ends  */}
          </div>
        </div>
        <div className="card-details  lg:px-0  flex-1 flex flex-col w-full   ">
          <div className="card-details-top  flex-row items-center  hidden lg:flex   h-1/3">
            <div className="inner_details flex flex-row gap-4  ">
              <div className="certifications flex flex-col  justify-around  ">
                <img
                  src={"/images/Offers/IATA.svg"}
                  className="w-full lg:h-6 xl:h-9 "
                />
                <h3 className="text-sm lg:text-[13px] lg:leading-[20px] text-center text-[#001B4C] font-medium mt-3">
                  IATA CERTIFIED EXCELLENCE
                </h3>
              </div>
              <div className="certifications flex flex-col items-center justify-center  ">
                <img
                  src={"/images/Offers/A+.svg"}
                  className="w-full lg:h-6 xl:h-9 "
                />
                <h3 className="text-sm font-medium mt-3 lg:text-[13px] lg:leading-[20px]   text-center text-[#001B4C]">
                  ACCREDITED BUSINESS
                </h3>
              </div>
              <div className="certifications flex flex-col items-center justify-center  ">
                <img
                  src={"/images/Offers/star.svg"}
                  className="w-full lg:h-6 xl:h-9 "
                />
                <h3 className="text-sm font-medium mt-3 lg:text-[13px] lg:leading-[20px] text-center text-[#001B4C]">
                  TRUSTPILOT TOP RATED
                </h3>
              </div>
            </div>
          </div>
          <div className="card-details-bottom flex flex-row  relative overflow-hidden  mt-2    h-2/3 ">
            <div className=" lg:absolute left  flex flex-col justify-between    ">
              <h3 className="font-semibold text-[12px] lg:text-[20px]  leading-[14px] text-[#001B4C] mt-6 ">
                {slides[current].offer_durations}
              </h3>
              <h1 className="font-bold text-[40px] lg:text-[37px] lg:leading-[45px] text-[#001B4C] my-2  lg:my-6 ">
                $ {slides[current].prize}*{" "}
                <span className="text-sm sm:text-lg lg:text-xl ml-2 text-[#001B4C] ">
                  USD
                </span>
              </h1>

              <h3 className="need_sudo font-bold text-[22px] lg:text-[34px] leading-[27px]   lg:leading-[42px]  text-[#001B4C] flex flex-row gap-2 items-center  my-1  ">
                {slides[current].locations}{" "}
                <div className="w-2 h-2 rotate-45 bg-[#F7BA00]"></div>
              </h3>
              <span className=" pt-2">
                <div className="w-8 h-0.5 bg-[#001B4C] border-none rounded  z-30"></div>
              </span>
              <h3 className="font-semibold  text-[12px] lg:text-[20px] leading-[34px] lg:leading-[45px] text-[#001B4C] my-1 lg:my-3 ">
                {slides[current].locations_description}
              </h3>
              <ul className="  flex-row  gap-4 pb-7 lg:pb-20 flex ">
                {slides.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => handleIndicator(index)}
                    className={` rounded-full ${
                      current === index
                        ? "w-10 h-2 bg-[#001B4C]"
                        : "w-2 h-2 bg-[#001b4c4d]"
                    }   transition-all duration-500 ease-in-out mt-4`}
                  ></li>
                ))}
              </ul>
            </div>
            <div className=" absolute deal w-48 text-white p-2 h-10 bg-[#F65F19]  rotate-[-48deg] lg:rotate-[48deg]   font-bold flex  items-center -right-14 bottom-6 lg:bottom-0 lg:top-0 mt-7 justify-center">
              Top Deal
            </div>
            <div className="absolute location_right   bottom-12 right-8 xl:right-10 hidden lg:block">
              <img src={"/images/Offers/plane.svg"} className="w-20 -right-4" />
            </div>
    
          </div>
        </div>
      </div>

 
    </div>
  );
};

export default OfferHeroSlider;
