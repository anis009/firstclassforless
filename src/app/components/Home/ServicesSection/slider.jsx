/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

export default function Slider({ slides }) {
  let [current, setCurrent] = useState(0);

  let previousSlide = () => {
    if (current === 0) setCurrent(slides.length - 1);
    else setCurrent(current - 1);
  };

  let nextSlide = () => {
    if (current === slides.length - 1) setCurrent(0);
    else setCurrent(current + 1);
  };

  return (
    <div className="overflow-hidden  relative rounded-lg">
      <div
        className={`flex transition ease-out duration-40 w-full`}
        style={{
          transform: `translateX(-${current * 100}%)`,
        }}
      >
        {slides.map((s, index) => {
          return (
            <img
              src={s}
              key={index}
              alt=""
              className="flex-none w-full h-full object-cover"
            />
          );
        })}
      </div>

      <div className="absolute top-4 sm:top-6 lg:top-6 -right-2 sm:-right-4 lg:-right-3   px-10 text-3xl  flex justify-items-stretch ">
        <div
          onClick={previousSlide}
          className={`w-[40px] h-[40px] sm:w-[40px] sm:h-[40px] lg:w-[40px] lg:h-[40px] mr-3 ${
            current == 0
              ? "bg-[#d4d4d466]  pointer-events-none "
              : "bg-[#F7BA00] cursor-pointer"
          } rotate-45 flex justify-center items-center`}
        >
          <LuArrowLeft className="-rotate-45 text-white text-xl" />
        </div>
        <div
          onClick={nextSlide}
          className={`w-[40px] h-[40px] sm:w-[40px] sm:h-[40px] lg:w-[40px] lg:h-[40px] ml-3 ${
            current == slides.length - 1
              ? "bg-[#d4d4d466] pointer-events-none"
              : "bg-[#F7BA00] cursor-pointer"
          } rotate-45 flex justify-center items-center`}
        >
          <LuArrowRight className="-rotate-45 text-white text-xl " />
        </div>
      </div>
    </div>
  );
}
