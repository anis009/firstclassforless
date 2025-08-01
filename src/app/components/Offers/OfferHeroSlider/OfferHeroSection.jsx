import React from "react";
import Carousel from "react-multi-carousel";
import OfferHeroSlider from "./OfferHeroSlider";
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
const data = [
  "/images/Services/services1.png",

  "/images/Services/services1.png",
  "/images/Services/services1.png",
  "/images/Services/services1.png",
  "/images/Services/services1.png",
 
];

const OfferHeroSection = () => {
  return (
    <section className="max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto ">
      <OfferHeroSlider />
    </section>
  );
};

export default OfferHeroSection;
