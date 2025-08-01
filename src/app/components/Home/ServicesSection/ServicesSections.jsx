import React from "react";
import Slider from "./slider";
import Image from "next/image";

import Carousel from "react-multi-carousel";

import "react-multi-carousel/lib/styles.css";
const CustomDot = ({ onMove, index, onClick, active }) => {
  // onMove means if dragging or swiping in progress.
  // active is provided by this lib for checking if the item is active or not.
  return (
    <li className="" onClick={() => onClick()}>
      <button
        className={`${
          active ? "w-10 h-2 bg-[#001B4C]" : "w-2 h-2  bg-[#001b4c4d]"
        } mx-2 rounded-full transition-all duration-500 ease-in-out mt-4 `}
      ></button>
    </li>
  );
};

const ServicesSections = () => {
  const slider = [
    "/images/Services/services1.png",
    "/images/Services/services1.png",
    "/images/Services/services1.png",
    "/images/Services/services1.png",
   
  ];

  const responsive = {
    // superLargeDesktop: {
    //   // the naming can be any, depends on you.
    //   breakpoint: { max: 4000, min: 3000 },
    //   items: 4
    // },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <section className="mt-8">
      <div className=" mx-auto inner-container max-w-fcfl px-5 md:px-fcfl fcfl:px-0">
        {/* This div work for small device  */}
        <div
          className="py-8 lg:hidden upper_container md:pl-8 "
          style={{
            background:
              "linear-gradient(to right, #f7ba001a 66.66%, #ffffff 66.66%, #ffffff 100%)",
          }}
        >
          <Carousel
            className="pb-6"
            customDot={<CustomDot />}
            responsive={responsive}
            // autoPlay={true}
            swipeable={true}
            draggable={true}
            showDots={true}
            infinite={true}
            // dotListClass="custom-dot-list-style"
            //   autoPlay={true}
            //       autoPlaySpeed={10000}
            //   responsive={responsive}
            removeArrowOnDeviceType={[
              "tablet",
              "mobile",
              "desktop",
              "superLargeDesktop",
            ]}

            // sliderClass="custom-slider-class"
            // itemClass="custom-item-class"
          >
            <div className="flex flex-col items-center justify-between gap-12 upper px-3  ">
              <div className="flex-1 w-full left-slider mt-3">
                <Slider slides={slider} />
              </div>
              <div className="flex-1  ">
                <div className="">
                  <h3 className="text-xl font-bold capitalize text-[#002B72] font-Montserrat">
                    FCFL is Trusted by Over 10K+ Luxury Travelers
                  </h3>
                  <p className="mt-3 text-base font-normal capitalize  text-[#001B4C] font-Montserrat">
                    Welcome to FCFL! Our commitment is to provide all our
                    clients with excellent personal service, 24 hours a day, 7
                    days a week. We have perfected the art of making your travel
                    experience as smooth as possible - from start to finish.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-between gap-12 lower px-3">
              <div className="flex-1  left-text">
                <div className="">
                  <h3 className="text-xl font-bold capitalize text-[#002B72] font-Montserrat">
                    Expert First & Business Class Travel Management
                  </h3>

                  <p className="text-base font-normal capitalize text-[#001B4C] font-Montserrat mt-3 ">
                    At FCFL you get your Personal Travel Concierge - your own
                    flight designer - whose priority is to understand your
                    travel needs. Save your valuable time and leave it to your
                    dedicated travel expert to take care of your trip
                    arrangements. Our specialists will give you access to unique
                    offers tailor-made with your preferences and
                    priorities top of mind.
                  </p>
                </div>
              </div>
              <div className="flex-1 right-slider">
                <Slider slides={slider} />
              </div>
            </div>
          </Carousel>
        </div>

        {/* This div work for  all others devices */}
        <div
          className="   mx-auto  hidden gap-24 py-8 pl-8 lg:block upper_container rounded-lg"
          style={{
            background:
              "linear-gradient(to right, #f7ba001a 66.66%, #ffffff 66.66%, #ffffff 100%)",
          }}
        >
          <div className="flex flex-row items-center justify-between gap-12 lg:gap-14 xl:gap-24 p-3 upper lg:mb-10">
            <div className="flex-1 left-slider ">
              <Slider slides={slider} />
            </div>
            <div className="flex-1 ml-4 right-text">
              <div className="">
                <h3 className="font-bold capitalize  font-Montserrat sm:text-sm md:text-lg lg:text-[24px] xl:text-[30px] leading-10 text-[#002B72]">
                  FCFL is Trusted by Over 10K+ Luxury Travelers
                </h3>
                <p className=" mt-4 font-normal capitalize  font-Montserrat sm:text-xs md:text-sm lg:text-[18px] leading-6 text-[#001B4C]">
                  Welcome to FCFL! Our commitment is to provide all our clients
                  with excellent personal service, 24 hours a day, 7 days a
                  week. We have perfected the art of making your travel
                  experience as smooth as possible - from start to finish.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center justify-between gap-12 lg:gap-14 xl:gap-24 ">
            <div className="flex-1 m-2 left-text">
              <div className="pl-16 2xl:pl-20 ">
                <h3 className="font-bold capitalize  font-Montserrat sm:text-sm md:text-lg lg:text-[23px] xl:text-[30px] leading-10 text-[#002B72]">
                  Expert First & Business Class Travel Management
                </h3>

                <p className="mt-4 font-normal capitalize font-Montserrat sm:text-xs md:text-sm lg:text-[18px] leading-6 text-[#001B4C]">
                  At FCFL you get your Personal Travel Concierge - your own
                  flight designer - whose priority is to understand your travel
                  needs. Save your valuable time and leave it to your dedicated
                  travel expert to take care of your trip arrangements. Our
                  specialists will give you access to unique offers tailor-made
                  with your preferences and priorities top of mind.
                </p>
              </div>
            </div>
            <div className="flex-1 right-slider">
              <Slider slides={slider} />
            </div>
          </div>
        </div>

        <div className="hidden mx-16 my-12 lower_container lg:block">
          <div className="flex flex-row gap-6 inner_lower ">
            <div className="p-8 travel ">
              <div className="innerTravel">
                <h3 className="font-bold capitalize text-[30px] leading-[41px] text-[#002B72]">
                  Real People Instead of Online Engines
                </h3>

                <p className=" mt-2 font-normal capitalize text-[18px] leading-[26px] text-[#001B4C]   lg:mt-4">
                  There are no website booking engines here. With FCFL, you deal
                  with a live person who understands your needs, negotiates
                  exclusive offers with the airlines to provide attractive fares
                  to you. Our fares and contracts are only available to us
                  because of the relationship we have with the major airlines,
                  all of which can only be legally supplied privately. This is
                  how you get the absolute best price and value.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center divider">
              <div className="w-5 h-5 bg-[#F7BA00] rotate-45"></div>
            </div>
            <div className="p-8 business">
              <div className="innserBusiness">
                <h3 className="font-bold capitalize text-[30px] leading-[41px] text-[#002B72]">
                  After-Hours Support Until You Return & 100% money-back
                </h3>

                <p className=" mt-2 font-normalcapitalize text-[18px] leading-[26px] text-[#001B4C]   lg:mt-4">
                  Expect customer service second to none – our experts are
                  available during weekends and holidays to offer professional
                  advice. Our free after-hours assistance means that if
                  unexpected changes occur there will always be an expert on
                  hand to provide immediate help. If there is any problem with
                  your flight, you get your full money back however you want!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSections;
