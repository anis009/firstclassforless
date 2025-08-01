import Image from "next/image";
import React, { useRef, useState } from "react";
import ExclusiveCard from "./ExclusiveCard";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import './ExclusiveBusiness.css'
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import PrevButton from "../../NextPrevButton/PrevButton";
import NextButton from "../../NextPrevButton/NextButton";
import PrevButtonCustom from "../../NextPrevButton/PrevButtonCustomEB";
import NextButtonCustom from "../../NextPrevButton/NextButtonCustomEB";
import { exclusiveBusinessData } from "./ExclusiveBusinessData";


const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1140 },
    items: 4
  },
  tablet: {
    breakpoint: { max: 1140, min: 960 },
    items: 3
  },
  mobile: {
    breakpoint: { max: 960, min: 0 },
    items: 2
  }
};

// const exclusiveBusinessData = [
//   {
//     bgImage: {
//       backgroundImage: 'url("images/Home/ExclusiveBusiness/Paris.svg")',
//       backgroundSize: "cover",

//     },
//     title: "Paris",
//     subTitle: "Paris Business Class Flights",
//     price: "$ 1,250*",
//     discountParcent: "50-60%",
//   },
//   {
//     bgImage: {
//       backgroundImage: 'url("images/Home/ExclusiveBusiness/Dubai.svg")',
//       backgroundSize: "cover",

//     },
//     title: "Dubai",
//     subTitle: "Dubai Business Class Flights",
//     price: "$ 1,520*",
//     discountParcent: "30-40%",
//   },
//   {
//     bgImage: {
//       backgroundImage: 'url("images/Home/ExclusiveBusiness/Rome.svg")',
//       backgroundSize: "cover",

//     },
//     title: "Rome",
//     subTitle: "Rome Business Class Flights",
//     price: "$ 1,320*",
//     discountParcent: "20-30%",
//   },
//   {
//     bgImage: {
//       backgroundImage: 'url("images/Home/ExclusiveBusiness/London.svg")',
//       backgroundSize: "cover",

//     },
//     title: "London",
//     subTitle: "London Business Class Flights",
//     price: "$ 1,560*",
//     discountParcent: "50-60%",
//   },
//   {
//     bgImage: {
//       backgroundImage: 'url("images/Home/ExclusiveBusiness/London.svg")',
//       backgroundSize: "cover",

//     },
//     title: "London",
//     subTitle: "London Business Class Flights",
//     price: "$ 1,560*",
//     discountParcent: "50-60%",
//   },
//   {
//     bgImage: {
//       backgroundImage: 'url("images/Home/ExclusiveBusiness/London.svg")',
//       backgroundSize: "cover",

//     },
//     title: "London",
//     subTitle: "London Business Class Flights",
//     price: "$ 1,560*",
//     discountParcent: "50-60%",
//   },
// ];

const ExclusiveBusiness = () => {
  const [isExclusiveBusinessGrid, setIsExclusiveBusinessGrid] = useState(false)
  const [isPrevDisabled, setIsPrevDisabled] = useState(true)
  const [isNextDisabled, setIsNextDisabled] = useState(false)

  const prevRef = useRef(null);
  const nextRef = useRef(null);


  const handleShowMoreLess = () => {
    setIsExclusiveBusinessGrid(!isExclusiveBusinessGrid)
  }

  return (
    <div className="max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto exclusive-business mt-6 lg:mt-16 select-none">
      <h3 className="exclusive-heading mx-auto font-bold text-[22px] lg:text-5xl text-sectionTitleColor md:mb-2 text-center">
        Exclusive Business
      </h3>
      <h3 className="exclusive-heading mx-auto font-bold text-[22px] lg:text-5xl text-sectionTitleColor mb-4 md:mb-7 text-center">
        Class Deals
      </h3>
      <p className="exclusive-sub-heading font-normal text-sm lg:text-[22px] text-sectionSubTitleColor leading-4 md:leading-[26.82px] text-center">
      Save 20-50% On Business Class Travel
      </p>
      {!isExclusiveBusinessGrid && (
        <>
          <div className="carousel-container relative hidden md:block">
            <PrevButtonCustom prevRef={prevRef} disabled={isPrevDisabled} />
            <NextButtonCustom nextRef={nextRef} disabled={isNextDisabled} />

            <Carousel className="mx-auto mt-6 md:mt-16 exclusive-business-slider relative z-0"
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
              customLeftArrow={<PrevButton prevRef={prevRef} />}
              customRightArrow={<NextButton nextRef={nextRef} />}
              beforeChange={(nextSlide) => {
                setIsPrevDisabled(nextSlide === 0)
                setIsNextDisabled(nextSlide === 2)
              }}
            // renderButtonGroupOutside
            >
              {exclusiveBusinessData?.map((data, index) => (
                <ExclusiveCard key={index} data={data} index={index} />
              ))}

            </Carousel>
          </div>
          <div className="md:hidden mobile-view grid grid-cols-2 gap-y-5 mt-10">
            {exclusiveBusinessData?.slice(0, 3).map((data, index) => (
              <ExclusiveCard key={index} data={data} index={undefined} />
            ))}
          </div>
        </>
      )}
      {isExclusiveBusinessGrid && (
        <TransitionGroup>
          <CSSTransition
            key="exclusive-grid-card"
            timeout={300}
            classNames="fade"
          >
            <div
              className="relative exclusive-grid-card grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-y-5 mt-16">
              {exclusiveBusinessData?.map((data, index) => (
                <ExclusiveCard key={index} data={data} index={undefined} />
              ))}
            </div>
          </CSSTransition>
        </TransitionGroup>
      )}

      <div className="show-all-wrapper flex flex-row items-center justify-center mt-[62px]">
        <div onClick={handleShowMoreLess} className="show-all px-[34px] py-1 lg:py-2 text-sectionTitleColor border-sectionTitleColor font-medium text-lg lg:text-xl rounded-md border cursor-pointer hover:bg-sectionTitleColor hover:text-white transition-all">
          {isExclusiveBusinessGrid && ('Slider View')}
          {!isExclusiveBusinessGrid && ('Show All')}

        </div>
      </div>
    </div>
  );
};

export default ExclusiveBusiness;
