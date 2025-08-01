import React, { useEffect, useRef, useState } from 'react'
import PrevButtonCustom from './PrevButtonCustom';
import NextButtonCustom from './NextButtonCustom';
import Carousel from 'react-multi-carousel';
import SearchResultCard from './SearcResultCard';
import PrevButton from '../../../NextPrevButton/PrevButton';
import NextButton from '../../../NextPrevButton/NextButton';
import Image from 'next/image';
import SearchBooking from './SearchBooking'
import { bottomCertificationData, searchResultSliderData } from '../../../../../services/data';
import MoblieCertification from '../MoblieCertification';
import SearchContactButtons from './SearchContactButtons';

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 3
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 3
  }
};

const getNumberOfVisibleSlide = (_screenWidth) => {
  if (_screenWidth > 1024) {
    return 4
  }
  return 3
}


const CustomDot = ({ onMove, index, onClick, active }) => {
  // onMove means if dragging or swiping in progress.
  // active is provided by this lib for checking if the item is active or not.
  return (
    <li className="" onClick={() => onClick()}>
      <button
        className={`${active ? "w-10 h-2 bg-[#001B4C]" : "w-2 h-2  bg-[#001b4c4d]"
          } mx-2 rounded-full transition-all duration-500 ease-in-out mt-4 `}
      ></button>
    </li>
  );
};

const MobileResultBottom = ({
  className,
  searchResults,
  searchLoading,
  
  togglePopup,
  handleNewMessagesWithContent,
  flightData,
  isPopupOpen,
}) => {
  const [sliderData, setSliderData] = useState(searchResultSliderData)
  const [isPrevDisabled, setIsPrevDisabled] = useState(true)
  const [isNextDisabled, setIsNextDisabled] = useState(false)
  const [allSelected, setAllSelect] = useState(false)
  const [numberOfVisibleSlide, setNumberOfVisibleSlide] = useState(() => {
    if (typeof window !== "undefined") {
      getNumberOfVisibleSlide(window.innerWidth)
    }
    return 3
  });
  const [screenWidth, setScreenWidth] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth;
    }
    return 0;
  });

  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const isInitialRender = useRef(true)

  const handleResultSelect = (_index) => {
    setSliderData((_prevs) => _prevs.map((_it, _in2) => {
      if (_index === _in2) {
        return {
          ..._it,
          selected: !_it.selected
        }
      }
      return _it
    }))
  }

  useEffect(() => {
    if (!isInitialRender.current) {
      setSliderData((_prevs) => _prevs.map((_it) => ({
        ..._it,
        selected: allSelected
      })))
    } else {
      isInitialRender.current = false;
    }

  }, [allSelected])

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
    setNumberOfVisibleSlide(getNumberOfVisibleSlide(screenWidth))
  }, [screenWidth])

  const handleResize = () => {
    if (typeof window !== "undefined") {
      setScreenWidth(window.innerWidth);
    }
  };

  return (
    <div className={`${className}`}>
      <div className={`result-slider mb-10`} >
        <div className={`slider-header flex md:mb-[-20px] justify-between flex-row-reverse md:flex-row ${searchResults.length === 0 ? 'hidden' : ''}`}>
          <div className="w-1/2 space-x-3 cursor-pointer select-none align-middle text-end">
            <input
              type="checkbox"
              className='text-xl font-semibold scale-150'
              name='select-all'
              id='select-all'
              checked={allSelected}
              onChange={(e) => setAllSelect(e.target.checked)}
            />
            <label htmlFor="select-all" className='text-xl font-semibold text-[#202020] '>Select All</label>
          </div>
          <div className="select-airlines w-1/2">
            <p className='text-xl text-[#202020] font-semibold'>Select Airlines</p>
          </div>
        </div>
        <div className={`slider-body relative mb-2 ${searchResults.length === 0 ? 'hidden' : ''}`}>

          <PrevButtonCustom
            prevRef={prevRef}
            disabled={isPrevDisabled}
            className='h-10 w-10 left-[-11px]'
          />
          <NextButtonCustom
            nextRef={nextRef}
            disabled={isNextDisabled || searchResults.length === 0}
            className='h-10 w-10 right-[-11px]'
          />

          <Carousel className="mx-auto mt-6 md:mt-16 feedback-client-slider relative pb-[40px] z-0"
            //        partialVisible={false}
            showDots={true}
            dotListClass="search-result-slider-dot"
            customDot={<CustomDot onMove={undefined} index={undefined} onClick={undefined} active={undefined} />}
            swipeable={true}
            draggable={true}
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
            //   containerClass="carousel"
            //   removeArrowOnDeviceType={["tablet", "mobile"]}
            //   deviceType={this.props.deviceType}
            itemClass="carousel-item-padding-40-px"
            customLeftArrow={<PrevButton prevRef={prevRef} onClick={undefined} />}
            customRightArrow={<NextButton nextRef={nextRef} onClick={undefined} />}
            beforeChange={(nextSlide) => {
              setIsPrevDisabled(nextSlide === 0)
              setIsNextDisabled(nextSlide === searchResults.length - numberOfVisibleSlide)
            }}
          // renderButtonGroupOutside
          >
            {searchResults?.map((data, index) => (
              <SearchResultCard
                key={index}
                data={data}
                index={index}
                onClick={() => {
                  handleResultSelect(index)
                }}
              />
            ))}

          </Carousel>

        </div>

        <div
          className={`search-result-zero min-h-[50px] flex justify-center items-center ${searchResults.length === 0 ? '' : 'hidden'}`}
        >
          <p>No Flight has been found.</p>
        </div>

        {/* <div className={`talk-to-our-agent text-center md:hidden my-10 mb-5`}>
          <button
            onClick={() => setIsBookingOpen(!isBookingOpen)}
            className={`font-semibold rounded-md border border-[#001B4C] hover:bg-[#001B4C] hover:text-white py-[8px] px-[20px] transition-all ${isBookingOpen ? 'bg-[#001B4C] text-white' : ''}`}
          >
            Talk to Our Agents
          </button>
        </div>

        <SearchBooking
          setTripType={() => { }}
          classNames={`pt-5 pb-10 ${isBookingOpen ? '' : 'hidden'} md:hidden transition-all`}
        /> */}

      </div>
      {/* --------------------- Old Design Start ----------------------- */}
      {/* <div className="result-bottom flex flex-row gap-5 mb-5">
        <div className="first-class-flight w-full lg:w-2/3 rounded-xl border border-[#E0E0E0] shadow-[0px_3px_20px_0px_#0000000D] flex overflow-hidden">
          <div className="premium-icon p-2 w-[150px] bg-primaryColor flex items-center">
            <Image className="inline w-8 lg:w-12 mx-auto"
              src={'/images/Home/Banner/premium.svg'}
              width={50}
              height={50}
              alt={'Premium'}
            />
          </div>
          <div className="premium-desc p-2 sm:pl-5 lg:p-4 space-y-3 sm:space-y-5 lg:space-y-3 flex flex-col justify-center items-start">
            <h3 className='text-sm md:text-base lg:text-lg font-bold'>INTERESTED IN FIRST CLASS FLIGHT ?</h3>
            <button className='text-sm font-semibold rounded-md border border-[#001B4C] py-[5px] px-[10px]'>
              View First Class Flights
            </button>
          </div>
        </div>
        <div className="off-percent w-auto sm:w-[200px] lg:w-1/3 rounded-xl border border-[#001B4C] p-3 px-0 lg:p-6 flex flex-col lg:flex-row gap-3 text-center lg:text-left">
          <div className="talk-icon">
            <Image className="inline h-12 md:h-16 w-auto"
              src={'/images/Home/Banner/call-dark-navy.svg'}
              width={50}
              height={50}
              alt={'Premium'}
            />
          </div>
          <div className="talk-desc ml-2 space-y-2 my-auto">
            <h4 className='text-sm sm:text-base font-bold'>70% OFF</h4>
            <p className='text-sm'>with out agents</p>
          </div>
        </div>
      </div> */}
      {/* --------------------- Old Design End ------------------------- */}
      <SearchContactButtons
        togglePopup={togglePopup}
        handleNewMessagesWithContent={handleNewMessagesWithContent}
        flightData={flightData}
        isPopupOpen={isPopupOpen}
      />
    </div>
  )
}

export default MobileResultBottom