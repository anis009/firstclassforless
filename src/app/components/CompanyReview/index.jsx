import React, { useEffect, useState, useRef } from "react";
import CompanyReviewCard from "./CompanyReviewCard";
import Carousel from "react-multi-carousel";
import PrevButton from "../NextPrevButton/PrevButton";
import NextButton from "../NextPrevButton/NextButton";
import PrevButtonCustom from '../NextPrevButton/PrevButtonCustomCF'
import NextButtonCustom from '../NextPrevButton/NextButtonCustomCF'
const dummy = [
  // {
  //   logo: "/images/Company/image 4.svg",
  //   averageReview: 4.5,
  //   comments: "Base on more than",
  //   totalReviews: 856,
  //   color: "blue",
  // },
  // {
  //   logo: "/images/Company/image 5.svg",
  //   averageReview: 4.3,
  //   comments: "Base on more than",
  //   totalReviews: 986,
  //   color: "green",
  // },
  // {
  //   logo: "/images/Company/image 6.svg",
  //   averageReview: 4.6,
  //   comments: "Excellent service!",
  //   totalReviews: 200,
  //   color: "yellow",
  // },
  // {
  //   logo: "/images/Company/image 7.svg",
  //   averageReview: 4.9,
  //   comments: "Average experience.",
  //   totalReviews: 100,
  //   color: "blue",
  // },
  {
    logo: "/images/Company/image 8.svg",
    averageReview: 4.9,
    comments: "Very satisfied",
    totalReviews: 10,
    color: "pink",
  },
  {
    logo: "/images/Company/image 9.svg",
    averageReview: 4.8,
    comments: "Very satisfied",
    totalReviews: 50,
    color: "red",
  },
  {
    logo: "/images/Company/image 7.svg",
    averageReview: 4.9,
    comments: "Very satisfied.",
    totalReviews: 20,
    color: "purple",
  },
  // {
  //   logo: "/images/Company/image 6.svg",
  //   averageReview: 4.8,
  //   comments: "Impressive!",
  //   totalReviews: 250,
  //   color: "black",
  // },
  // {
  //   logo: "/images/Company/image 5.svg",
  //   averageReview: 4.9,
  //   comments: "Decent service.",
  //   totalReviews: 120,
  //   color: "red",
  // },
  // {
  //   logo: "/images/Company/image 4.svg",
  //   averageReview: 4.9,
  //   comments: "Good value for money.",
  //   totalReviews: 180,
  //   color: "blue",
  // },
];
const responsive ={
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 1600 },
    items: 6,
  },
  desktop: {
    breakpoint: { max: 1600, min: 1024 },
    items: 4,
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
    <div className="max-w-fcfl px-10 md:px-fcfl fcfl:px-0 mx-auto mb-3 ">
      <div className="inner_details flex flex-row gap-9 justify-center items-center  py-16 px-2  ">
        <div className="certifications flex flex-col  justify-around  gap-4">
          <img src={"/images/Offers/iata1.svg"} className=" h-[22px] sm:h-[40px]  "  />
          <h3 className="font-medium text-[11px]  text-center   sm:text-[15px] leading-[15px] sm:leading-[23px] font-Poppins">
            IATA CERTIFIED EXCELLENCE
          </h3>
        </div>
        <div className="certifications flex flex-col items-center justify-center  gap-4">
          <img src={"/images/Offers/A+.svg"} className="h-[22px] sm:h-[40px]" />
          <h3 className="font-medium text-[11px]  text-center   sm:text-[15px] leading-[15px] sm:leading-[23px] font-Poppins">
            ACCREDITED BUSINESS
          </h3>
        </div>
        <div className="certifications flex flex-col items-center justify-center  gap-4">
          <img src={"/images/Offers/star.svg"} className="h-[22px] sm:h-[40px]" />
          <h3 className="font-medium text-[11px]  text-center   sm:text-[15px] leading-[15px] sm:leading-[23px] font-Poppins">
            TRUSTPILOT TOP RATED
          </h3>
        </div>
      </div>
      <div className="company_review">
        <div className="carousel-container relative">
        <PrevButtonCustom
          prevRef={prevRef}
          disabled={isPrevDisabled}
        />
        <NextButtonCustom
          nextRef={nextRef}
          disabled={isNextDisabled || dummy.length === 1}
        />
          <Carousel className="relative z-0"
            // className="mx-auto"
            //        partialVisible={false}
            
            swipeable={true}
            draggable={true}
            //   showDots={true}
            responsive={responsive}
            //   ssr={true} // means to render carousel on server-side.
            infinite={true}
            //   centerMode={true}
            autoPlay={true}
            //   autoPlay={this.props.deviceType !== "mobile" ? true : false}
            autoPlaySpeed={10000}
            //   keyBoardControl={true}
            //   customTransition="all .5"
            //   transitionDuration={1000}
            //   containerClass="carousel"
            //   removeArrowOnDeviceType={["tablet", "mobile"]}
            //   deviceType={this.props.deviceType}
            

          dotListClass="custom-dot-list-style"
          itemClass="carousel-item-padding-40-px"
          customLeftArrow={<PrevButton prevRef={prevRef} onClick={undefined} />}
          customRightArrow={<NextButton nextRef={nextRef} onClick={undefined} />}
          beforeChange={(nextSlide) => {
            // console.log('before change staticFeedbacks.length: ', staticFeedbacks.length)
            console.log('before change nextSlide: ', nextSlide)
            setIsPrevDisabled(nextSlide === 0)
            setIsNextDisabled(nextSlide === dummy.length - numberOfVisibleSlide)
          }}
          afterChange={(prevSlide) => {
            // console.log('after change prevSlide: ', prevSlide)
          }}
            // renderButtonGroupOutside
          >
            {dummy.map((data, index) => (
              <CompanyReviewCard key={index} data={data} index={index} />
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default index;
