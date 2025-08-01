import React, { useEffect, useState, useRef } from "react";
import TrustPilotReviewCard from "./TrustPilotReviewCard";
import Carousel from "react-multi-carousel";
import PrevButton1 from "../NextPrevButton/PrevButton1";
import NextButton1 from "../NextPrevButton/NextButton1";
import PrevButtonCustom1 from "../NextPrevButton/PrevButtonCustom1";
import NextButtonCustom1 from "../NextPrevButton/NextButtonCustom1";
import Rating from "../Rating/Rating";
// import { Rating } from "@material-tailwind/react";

const dummy = [
  {
    clientName: "Elizabeth Tan, HU",
    messages: "Great",
    averageReview: 5.0,
    quotate:
      "I highly recommend this team and their services . I have booked several flights and I can’t wait to book more because the value is unbeatable!! They were patient and attentive with me even though I changed my dates and destinations a few times. You won’t regret it.",
    time: "1 day ago",
  },
  {
    clientName: "Lyn E, SG",
    messages: "Great Experience",
    averageReview: 5.0,
    quotate:
      "Jason is a superstar! He is knowledgeable, helpful and gets the best prices!!!! Highly recommend his services!",
    time: "3 days ago",
  },
  {
    clientName: "Allan, US",
    messages: "Excellent service!",
    averageReview: 5.0,
    quotate:
      "Jason was excellent. I had several changes to my itinerary and he was always ready to be of service and very patient. He found me perfect routes and I believe I saved several hundred dollars by booking with FCFL.",
    time: "5 days ago",
  },
  {
    clientName: "Michael Rosenberg, US",
    messages: "Great experience.",
    averageReview: 5.0,
    quotate:
      "Jason was patient and provided us with many flight options. He answered our questions and we felt comfortable moving forward with him and FCFL.",
    time: "1 week ago",
  },
  {
    clientName: "Darrell Hill, US",
    messages: "Best service ever!",
    averageReview: 5.0,
    quotate:
      "Our reservations agent Precious was indeed precious. He provided extraordinary service over a period of days, getting us remarkably low fares for a very complex round-the-world trip.",
    time: "2 weeks ago",
  },
  // {
  //   clientName: "Company F",
  //   messages: "Could be better.",
  //   averageReview: 3.5,
  //   quotate: "Needs improvement.",
  //   time: "3 weeks ago",
  // },
  // {
  //   clientName: "Company G",
  //   messages: "Very satisfied.",
  //   averageReview: 4.7,
  //   quotate: "Amazing service!",
  //   time: "1 month ago",
  // },
  // {
  //   clientName: "Company H",
  //   messages: "Impressive!",
  //   averageReview: 4.4,
  //   quotate: "Great value for money!",
  //   time: "2 months ago",
  // },
  // {
  //   clientName: "Company I",
  //   messages: "Decent service.",
  //   averageReview: 3.9,
  //   quotate: "Satisfactory.",
  //   time: "6 months ago",
  // },
  // {
  //   clientName: "Company J",
  //   messages: "Good value for money.",
  //   averageReview: 4.3,
  //   quotate: "Worth every penny!",
  //   time: "1 year ago",
  // },
];

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 1600 },
    items: 6,
  },
  desktop: {
    breakpoint: { max: 1600, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 560 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 560, min: 0 },
    items: 1,
  },
};

const getNumberOfVisibleSlide = (_screenWidth) => {
  if (_screenWidth > 3000) {
    return 5;
  } else if (_screenWidth > 1024) {
    return 4;
  } else if (_screenWidth > 540) {
    return 2;
  }
  return 1;
};

const CustomDot = ({ onMove, index, onClick, active }) => {
  return (
    <li className="" onClick={() => onClick()}>
      <button
        className={`${
          active ? "w-10 h-2 bg-[#001B4C]" : "w-2 h-2  bg-[#001b4c4d]"
        } mx-2 rounded-full transition-all duration-500 ease-in-out mt-4  `}
      ></button>
    </li>
  );
};

const Index = () => {
  const [contentViewType, setContentViewType] = useState("carousel");
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const [numberOfVisibleSlide, setNumberOfVisibleSlide] = useState(() => {
    return getNumberOfVisibleSlide(
      typeof window !== "undefined" ? window.innerWidth : 0
    );
  });
  const [screenWidth, setScreenWidth] = useState(() => {
    return typeof window !== "undefined" ? window.innerWidth : 0;
  });

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setScreenWidth(window.innerWidth);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }
  }, []);

  useEffect(() => {
    setNumberOfVisibleSlide(getNumberOfVisibleSlide(screenWidth));
  }, [screenWidth]);

  return (
    <div className="bg-[#F7BA001A]">
      <div className="max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto pb-5">
        <div className="inner_details flex flex-col items-center justify-center gap-4  p-7 ">
          <div className="trustPilotHeader font-normal text-[13px] sm:text-[22px] leading-[25px] lg:leading-[26px] text-center">
            Outstanding Reputation on Trustpilot: Countless Reviews Singing
            Praises of Excellence
          </div>
          <img src={`/images/Company/image 9.svg`} alt="TrustPilot Logo" />
          {/* <Rating
            name="half-rating-read"
            value={4}
            unratedColor="#00B67A"
            ratedColor="green"
            readonly
          /> */}
          <Rating value={4} inactiveColor="gray" activeColor="green" readOnly />
        </div>
        <div className="trustPilot_review">
          <div className="relative">
            <PrevButtonCustom1 prevRef={prevRef} disabled={isPrevDisabled} />
            <NextButtonCustom1
              nextRef={nextRef}
              disabled={isNextDisabled || dummy.length === 1}
            />
            <Carousel
              className="  pb-10 mx-2"
              draggable={true}
              showDots={true}
              customDot={
                <CustomDot
                  onMove={undefined}
                  index={undefined}
                  onClick={undefined}
                  active={undefined}
                />
              }
              responsive={responsive}
              autoPlay={true}
              autoPlaySpeed={10000}
              dotListClass="custom-dot-list-style"
              customLeftArrow={
                <PrevButton1 prevRef={prevRef} onClick={undefined} />
              }
              customRightArrow={
                <NextButton1 nextRef={nextRef} onClick={undefined} />
              }
              beforeChange={(nextSlide) => {
                setIsPrevDisabled(nextSlide === 0);
                setIsNextDisabled(
                  nextSlide === dummy.length - numberOfVisibleSlide
                );
              }}
            >
              {dummy.map((data, index) => (
                <TrustPilotReviewCard key={index} data={data} index={index} />
              ))}
            </Carousel>
          </div>
        </div>
      </div>

      <div className="hr hidden  sm:flex justify-center items-center">
        <hr className="w-[30%] h-[2px] bg-[#001B4C] opacity-50 " />
      </div>
    </div>
  );
};

export default Index;
