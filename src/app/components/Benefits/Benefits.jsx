import React from "react";
import Image from "next/image";
import Carousel from "react-multi-carousel";
import BenefitsCard from "./BenefitsCard";

import "react-multi-carousel/lib/styles.css";

const data = [
  {
    img: "/images/Benefits/reliable.svg",
    title: "Premium Service & Expert Travel Concierge",
    description:
      "Your Travel Manager is always up-to-date with the latest tips and techniques of the industry; hence, your very best travel experience is guaranteed. We will not present you offers unless we feel you will truly benefit from them.",
  },
  {
    img: "/images/Benefits/global.svg",
    title: "Going the Extra Mile & Providing Extra Care",
    description:
      "FCFL Travel Concierge will design a personalized trip itinerary with your preferences top of mind. We prefer the extra care that comes from a hands-on approach that exceeds expectations.",
  },
  {
    img: "/images/Benefits/team.svg",
    title: "Insider Deals at Unbeatable Prices",
    description:
      "Our offers are so exclusive that we have to keep itinerary details secret until you contact a Travel Concierge. Get insider access to unique offers unavailable to public. The very best fares are not on the internet, they are with FCFL travel experts..",
  },
  {
    img: "/images/Benefits/Support.png",
    title: "Real People Instead of Online Engines",
    description:
      "There are no website booking engines here. With FCFL, you deal with a live person who understands your needs, negotiates exclusive offers with the airlines to provide attractive fares to you.",
  },
  {
    img: "/images/Benefits/global.svg",
    title: "Complex Itineraries & Multi-airline Flights",
    description:
      "With FCFL one-on-one planning and booking services, not only do we search for the lowest round-trip fares on your favorite airlines, we also look for the best priced combination of one-way and return fares on two or more different carriers to make sure you get the best value for your money..",
  },
  {
    img: "/images/Benefits/team.svg",
    title: "After-hours Support Until You Return",
    description:
      "Expect customer service second to none – our experts are available during weekends and holidays to offer professional advice. Our free after-hours assistance means that if unexpected changes occur there will always be an expert on hand to provide immediate help.",
  },
  {
    img: "/images/Benefits/global.svg",
    title: "Flexible Tickets & 100% Money-back Guaranteed",
    description:
      "All our fares now have flexible booking policy: Exchange and/or cancelation is available with most of our partner airlines. You get 100% return of your money, if anything should happen.",
  },
];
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
const Benefits = () => {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 1280 },
      items: 3,
    },
    desktop: {
      breakpoint: { max: 1280, min: 960 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 960, min: 0 },
      items: 1,
    },
    // mobile: {
    //   breakpoint: { max: 464, min: 0 },
    //   items: 1
    // }
  };
  return (
    <section className="bg-[#fbfbfb] py-4 ">
      <div className=" max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto py-3 ">
        <Carousel
          className="benefit-slider py-5"
          customDot={<CustomDot />}
          responsive={responsive}
          autoPlay={false}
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
          {data.map((item, index) => (
            <BenefitsCard key={index} {...item} index={index} />
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default Benefits;
