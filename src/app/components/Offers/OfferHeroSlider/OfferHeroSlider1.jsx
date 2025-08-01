import React from "react";
import { exclusiveBusinessData } from "../../Home/ExclusiveBusiness/ExclusiveBusinessData";
import Slider from "../../Home/ServicesSection/slider";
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
    url: "/images/Services/services1.png",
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
    <div className="relative">
      <div className="absolute   bg-green-800  mx-auto w-[80vw]">
  def
      </div>
      <div className="absolute h-[460px] w-full bg-[#f7ba001a] ">abc</div>
    </div>
  );
};

export default OfferHeroSlider;
