import React, { useEffect, useState, useRef } from "react";
import Carousel from "react-multi-carousel";
import PrevButton1 from "../NextPrevButton/PrevButton1";
import NextButton1 from "../NextPrevButton/NextButton1";
import PrevButtonCustom1 from "../NextPrevButton/PrevButtonCustom1";
import NextButtonCustom1 from "../NextPrevButton/NextButtonCustom1";
import { Rating } from "@material-tailwind/react";
import ClientReviewCard from "./ClientReviewCard";
// import FeedbackCard from "../Home/ClientFeedback/FeedbackCard";
const staticFeedbacks = [
  {
    clientName: `John`,
    feedback: `I highly recommend this team and their services . I have booked several flights and I can’t wait to book more because the value is unbeatable!! They were patient and attentive with me even though I changed my dates and destinations a few times. You won’t regret it.`,
    address: `New York - Dubai`,
    profession: ``,
    companyName: `British Airways`,
    date: `02.08.2023`,
  },
  {
    clientName: `Adeline`,
    feedback: `Fred was great to work with. Very knowledgeable and followed up with booking.`,
    address: `Milan - Funchal`,
    profession: `First Class`,
    companyName: `American Airlines`,
    date: `01.05.2023`,
  },
  {
    clientName: `Thomas`,
    feedback: `Kris listens and make sure that the customer is satisfied.`,
    profession: `Business`,
    address: `Milan - Funchal`,
    companyName: `British Airways`,
    date: `26.07.2022`,
  },
  {
    clientName: `Abitha`,
    feedback: `Madeline has been great agent to deal with. Will use him again.`,
    address: `Little Rock - Budapest`,
    profession: `Business`,
    companyName: `Turkish Airlines`,
    date: `15.01.2024`,
  },
  {
    clientName: "Dylan",
    feedback: "Working with Samantha has been an absolute pleasure. ",
    address: "Sydney - New York",
    profession: "Technology",
    companyName: "Tech Innovations Inc.",
    date: "20.02.2024",
  },
  {
    clientName: "Rita",
    feedback:
      "Kudos to Alex for providing exceptional service. His attention to detail.",
    address: "London - Paris",
    profession: "Finance",
    companyName: "Global Finance Solutions",
    date: "10.03.2024",
  },
  {
    clientName: "Santiago",
    feedback:
      "Elena has exceeded our expectations with her creativity and skill.",
    address: "Miami - Barcelona",
    profession: "Creative",
    companyName: "Artistic Creations Studio",
    date: "05.04.2024",
  },
];
const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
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
  // onMove means if dragging or swiping in progress.
  // active is provided by this lib for checking if the item is active or not.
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

const index = () => {
  const [contentViewType, setContentViewType] = useState("carousel");
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const [numberOfVisibleSlide, setNumberOfVisibleSlide] = useState(() => {
    if (typeof window !== "undefined") {
      getNumberOfVisibleSlide(window.innerWidth);
    }
    return 3;
  });
  const [screenWidth, setScreenWidth] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth;
    }
    return 0;
  });

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }
  }, []);

  useEffect(() => {
    // console.log('screenWidth: ', screenWidth)
    setNumberOfVisibleSlide(getNumberOfVisibleSlide(screenWidth));
  }, [screenWidth]);

  const handleResize = () => {
    if (typeof window !== "undefined") {
      setScreenWidth(window.innerWidth);
    }
  };
  return (
    <div className="Company_review max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto my-10">
      <div className="relative sm:hidden">
        <PrevButtonCustom1 prevRef={prevRef} disabled={isPrevDisabled} />
        <NextButtonCustom1
          nextRef={nextRef}
          disabled={isNextDisabled || staticFeedbacks.length === 1}
        />
        <Carousel
          className=""
          //        partialVisible={false}
          // swipeable={true}
          draggable={true}
          // showDots={true}
          // customDot={<CustomDot />}
          responsive={responsive}
          //   ssr={true} // means to render carousel on server-side.
          // infinite={true}
          //   centerMode={true}
          autoPlay={true}
          //   autoPlay={this.props.deviceType !== "mobile" ? true : false}
          autoPlaySpeed={10000}
          //   keyBoardControl={true}
          //   customTransition="all .5"
          //   transitionDuration={1000}
          // containerClass="carousel"
          //   removeArrowOnDeviceType={["tablet", "mobile"]}
          // deviceType={this.props.deviceType}

          dotListClass="custom-dot-list-style "
          // itemClass="carousel-item-padding-40-px"
          customLeftArrow={
            <PrevButton1 prevRef={prevRef} onClick={undefined} />
          }
          customRightArrow={
            <NextButton1 nextRef={nextRef} onClick={undefined} />
          }
          beforeChange={(nextSlide) => {
            // console.log('before change staticFeedbacks.length: ', staticFeedbacks.length)
            console.log("before change nextSlide: ", nextSlide);
            setIsPrevDisabled(nextSlide === 0);
            setIsNextDisabled(
              nextSlide === staticFeedbacks.length - numberOfVisibleSlide
            );
          }}
        >
          {staticFeedbacks?.map((data, index) => (
            <ClientReviewCard key={index} data={data} index={index} />
          ))}
        </Carousel>
      </div>
      <div className={`Clientfeedbak-all hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-5 `}>
        {staticFeedbacks?.map((data, index) => (
          <ClientReviewCard key={index} data={data} index={index} />
        ))}
      </div>

      <div className="show-all-wrapper flex flex-row items-center justify-center mt-[62px]">
        <div
          // onClick={() => setContentViewType(contentViewType === 'carousel' ? 'grid' : 'carousel')}
          className="show-all px-[34px] py-1 lg:py-2 bg-primaryColor hover:bg-white text-white hover:text-primaryColor border-primaryColor  font-medium text-lg lg:text-xl rounded-md border cursor-pointer transition-all"
        >
          {contentViewType === 'carousel' ? 'Show All' : 'Show Slider'}
        </div>
      </div>
    </div>
  );
};

export default index;
