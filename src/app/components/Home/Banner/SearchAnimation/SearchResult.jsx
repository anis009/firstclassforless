import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import PrevButton from "../../../NextPrevButton/PrevButton";
import NextButton from "../../../NextPrevButton/NextButton";
import SearchResultCard from "./SearcResultCard";
import PrevButtonCustom from "./PrevButtonCustom";
import NextButtonCustom from "./NextButtonCustom";
import { useRouter } from "next/router";
import { FcCallback } from "react-icons/fc";
import { MdOutlineSupportAgent } from "react-icons/md";
import PhoneInput from "react-phone-number-input";
import { IoCall } from "react-icons/io5";
import { MdPhoneCallback } from "react-icons/md";
import { IntercomProvider, useIntercom } from "react-use-intercom";
import {
  bottomCertificationData,
  searchResultSliderData,
} from "../../../../../services/data";
import { ColorRing } from "react-loader-spinner";
import SearchContactButtons from "./SearchContactButtons";
import { useDispatch, useSelector } from "react-redux";

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 4,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 3,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 3,
  },
};

const getNumberOfVisibleSlide = (_screenWidth) => {
  if (_screenWidth > 1024) {
    return 4;
  }
  return 3;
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

const SearchResult = ({
  searchResults,
  setSearchResults,
  searchLoading,
  airportInfo,

  isPopupOpen,
  setIsPopupOpen,
  paramData,
  setParamData,
  flightData,
  setFlightData,
  togglePopup,
  handleNewMessagesWithContent,

  isChatOpen,
  showNewMessage,
  hideChat,
  clickedOnce,
  setClickedOnce,
}) => {
  const dispatch = useDispatch();
	const { tripType } = useSelector((state) => state.trip);
  const router = useRouter();
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const [numberOfVisibleSlide, setNumberOfVisibleSlide] = useState(() => {
    if (typeof window !== "undefined") {
      getNumberOfVisibleSlide(window.innerWidth);
    }
    return 3;
  });
  const [allSelected, setAllSelect] = useState(false);

  const [totalDiscountPrice, setTotalDiscountPrice] = useState(0);
  const [totalPrevPrice, setTotalPrevPrice] = useState(0);
  const [selectedDiscountPrice, setSelectedDiscountPrice] = useState(0);
  const [selectedPrevPrice, setSelectedPrevPrice] = useState(0);
  const [screenWidth, setScreenWidth] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth;
    }
    return 0;
  });

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const isInitialRender = useRef(true);

  useEffect(() => {
    // Get current URL parameters
    const { query } = router;

    // Parse and access specific parameters
    const from = query.from;
    const to = query.to;
    const departure = query.departure;
    const arrival = query.arrival;
    const adults = query.adults;
    const fromcity = query.fromcity;
    const tocity = query.tocity;
    const travel_class = query.ptype;
    const flightData = {
      from: query.fromcity,
      to: query.tocity,
      departure: query.departure,
      arrival: query.arrival,
      flight_type:
        query.arrival == null || query.arrival == "" ? "One Way" : "Round Way",
      travel_class: query.ptype,
      no_of_passengers: query.adults,
    };

    setFlightData(flightData);
    let message = `Hi, Do you have a discount for ${from} (${fromcity}) - ${to}(${tocity}) I am leaving on ${departure}`;

    message += tripType === "round-trip"? ` and want to return on ${arrival}` : "";
    message += `. I want to fly ${travel_class} class and The number of passenger/s ${adults}`;

    setParamData(message);

    // arrival.length>0? setParamData(
    //   "Hi, Do you have a discount for " +
    //   from +
    //   " (" +
    //   fromcity +
    //   ") - " +
    //   to +
    //   "(" +
    //   tocity +
    //   ") I am leaving on " +
    //   departure +
    //   " and want to return on " +
    //    arrival ,
    //   ". The number of passenger/s " +
    //   adults
    // ):setParamData(
    //   "Hi, Do you have a discount for " +
    //   from +
    //   " (" +
    //   fromcity +
    //   ") - " +
    //   to +
    //   "(" +
    //   tocity +
    //   ") I am leaving on " +
    //   departure +
    //   ". The number of passenger/s " +
    //   adults
    // );
    // Do something with the parameters
    console.log("frommmmmm:", from);
    console.log("Tooooo:", to);
  }, [router]);

  useEffect(() => {
    let timeoutId;

    if (clickedOnce) {
      // After 5 seconds, automatically trigger a second click event
      timeoutId = setTimeout(() => {
        // handleNewMessagesWithContent();
        setClickedOnce(false); // Reset clickedOnce after the second click
      }, 7000);
    }

    // Clean up the timeout
    return () => clearTimeout(timeoutId);
  }, [clickedOnce]);

  useEffect(() => {
    if (isChatOpen) {
      showNewMessage(paramData);
    }
  }, [isChatOpen]);

  //  useEffect(()=>{
  //   showNewMessage('Hello Moon Vai');
  //  },[show])
  useEffect(() => {
    if (!isInitialRender.current) {
      setSearchResults((_prevs) =>
        _prevs.map((_it) => ({
          ..._it,
          selected: allSelected,
        }))
      );
    } else {
      isInitialRender.current = false;
    }
  }, [allSelected]);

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

  useEffect(() => {
    // let _tDiscountPrice = 0;
    // let _tPrevPrice = 0;
    let _sDiscountPrice = 0;
    let _sPrevPrice = 0;

    const _priceAray = searchResults
      .filter((_it) => _it.selected)
      .map((_it) => _it);

    // console.log('_priceArray: ', _priceAray)

    // setTotalDiscountPrice(_tDiscountPrice);
    // setTotalPrevPrice(_tPrevPrice);
    if (_priceAray.length) {
      setSelectedDiscountPrice(_priceAray?.[0].price.discountTotal || 0.0);
      setSelectedPrevPrice(_priceAray?.[0].price.grandTotal || 0.0);
    } else if (searchResults.length) {
      setSelectedDiscountPrice(searchResults?.[0].price.discountTotal || 0.0);
      setSelectedPrevPrice(searchResults?.[0].price.grandTotal || 0.0);
    }
  }, [searchResults]);

  const handleResultSelect = (_index) => {
    setSearchResults((_prevs) =>
      _prevs.map((_it, _in2) => {
        if (_index === _in2) {
          return {
            ..._it,
            selected: !_it.selected,
          };
        }
        return _it;
      })
    );
  };

  return (
    <div className="h-full result-wrapper xl:w-2/3 ">
      <div className="p-6 bg-white rounded-md text-sectionTitleColor">
        {/* <div className="search-header border-b border-[#E0E0E0] flex justify-between md:content-between sm pb-6">
					<div
						className="w-1/2 my-auto space-x-2 cursor-pointer select-none edit-search md:w-1/3"
						onClick={() => router.replace("/")}
					>
						<Image
							className="inline w-auto h-4 sm:h-6"
							src={"/images/Home/Banner/search-icon.svg"}
							width={50}
							height={50}
							alt={"Search"}
						/>
						<span className="font-semibold ">Edit search</span>
					</div>
					<div className="hidden w-1/3 my-auto space-x-4 text-center md:block from-to">
						<Image
							className="inline w-auto h-4 mb-1 sm:h-5"
							src={"/images/Home/Banner/aero-45.svg"}
							width={50}
							height={50}
							alt={"Aeroplane"}
						/>
						<span className="text-lg font-semibold ">{airportInfo?.fromCity || airportInfo.fromCode || ''}</span>
						<span className="text-lg font-semibold ">-</span>
						<span className="text-lg font-semibold ">{airportInfo?.toCity || airportInfo.toCode || ''}</span>
					</div>
					<div className="w-1/2 my-auto save-extra md:w-1/3 text-end">
						<span className="text-lg font-semibold text-customRed">
							Save extra $300
						</span>
					</div>
				</div> */}
        {/* ------------------------------------------------------------ */}
        <div className="my-auto mt-4 space-x-4 text-center md:hidden from-to">
          <Image
            className="inline w-auto h-4 mb-1 sm:h-5"
            src={"/images/Home/Banner/aero-45.svg"}
            width={50}
            height={50}
            alt={"Aeroplane"}
          />
          <span className="text-lg font-semibold ">New York</span>
          <span className="text-lg font-semibold ">-</span>
          <span className="text-lg font-semibold ">London</span>
        </div>
        <div className="price-info md:border-b border-[#E0E0E0] pb-4 md:pb-6 flex flex-col-reverse lg:flex-row gap-5 ">
          <div className="flex justify-center gap-4 px-5 my-auto deal lg:w-1/2 md:py-4">
            <div className="my-auto deal-icon">
              <Image
                className="inline w-auto h-8 xs:h-8"
                src={"/images/Home/Banner/card.svg"}
                width={50}
                height={50}
                alt={"Deal Hook"}
              />
            </div>
            <div className="space-y-2 deal-desc">
              <p className="text-sm text-[#202020]">Deal of the Day</p>
              <p className="text-sm text-[#202020] font-semibold">
                Limited time offer, ends on January 15.
              </p>
            </div>
          </div>
          <div className="mb-3 price lg:w-1/2 md:mb-1">
            <div className="flex items-end justify-center gap-3 price-amount lg:justify-end">
              <p className="mb-3 text-lg line-through md:text-xl">
                ${selectedPrevPrice}
              </p>
              <p className="text-[50px] font-bold">${selectedDiscountPrice}</p>
              <p className="self-start mt-3 font-semibold">*USD</p>
            </div>
            <div className="mt-3 text-center price-desc lg:text-end md:mt-1">
              {/* <p className="text-[#202020]">
                Business Class, return trip, per person
              </p> */}
            </div>
          </div>
        </div>
        {/* ------------------------------------------------------------ */}
        <div className="hidden result-slider md:block">
          {/* <div className={`slider-header flex mt-5 md:mb-[-20px] justify-between flex-row-reverse md:flex-row ${searchResults.length === 0 ? 'hidden' : ''}`}>
						<div className="w-1/3 space-x-3 align-middle cursor-pointer select-none">
							<input
								type="checkbox"
								className="text-sm font-semibold"
								name="select-all"
								id="select-all"
								checked={allSelected}
								onChange={(e) => setAllSelect(e.target.checked)}
							/>
							<label
								htmlFor="select-all"
								className="text-sm font-semibold text-[#202020] "
							>
								Select All
							</label>
						</div>
						<div className="w-1/3 text-center select-airlines">
							<p className="text-xl text-[#202020] font-semibold">
								Select Airlines
							</p>
						</div>
						<div className="hidden w-1/3 talk-to-our-agent text-end md:block">
							<button className="text-sm font-semibold rounded-md border border-[#001B4C] py-[5px] px-[10px]">
								Talk to Our Agents
							</button>
						</div>
					</div> */}
          <div
            className={`relative mb-2 slider-body ${
              searchResults.length === 0 ? "hidden" : ""
            }`}
          >
            <PrevButtonCustom
              prevRef={prevRef}
              disabled={isPrevDisabled}
              className="h-10 lg:h-8 w-10 lg:w-8 left-[-11px] lg:left-[-8px]"
            />
            <NextButtonCustom
              nextRef={nextRef}
              disabled={isNextDisabled || searchResults.length === 1}
              className="h-10 lg:h-8 w-10 lg:w-8 right-[-11px] lg:right-[-8px]"
            />

            <Carousel
              className="mx-auto mt-5 md:mt-10 feedback-client-slider relative pb-[40px] z-0"
              //        partialVisible={false}
              showDots={true}
              dotListClass="search-result-slider-dot"
              customDot={
                <CustomDot
                  onMove={undefined}
                  index={undefined}
                  onClick={undefined}
                  active={undefined}
                />
              }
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
              customLeftArrow={
                <PrevButton prevRef={prevRef} onClick={undefined} />
              }
              customRightArrow={
                <NextButton nextRef={nextRef} onClick={undefined} />
              }
              beforeChange={(nextSlide) => {
                console.log("sliding nextSlide: ", nextSlide);
                console.log(
                  "sliding numberOfVisibleSlide: ",
                  numberOfVisibleSlide
                );
                console.log(
                  "sliding nextSlide === searchResults.length - numberOfVisibleSlide: ",
                  nextSlide === searchResults.length - numberOfVisibleSlide
                );
                setIsPrevDisabled(nextSlide === 0);
                setIsNextDisabled(
                  nextSlide === searchResults.length - numberOfVisibleSlide
                );
              }}
              // renderButtonGroupOutside
            >
              {searchResults?.map((data, index) => (
                <SearchResultCard
                  key={index}
                  data={data}
                  index={index}
                  onClick={() => handleResultSelect(index)}
                />
              ))}
            </Carousel>
          </div>
          <div
            className={`search-result-zero min-h-[200px] flex justify-center items-center ${
              searchResults.length === 0 ? "" : "hidden"
            }`}
          >
            <p>No Flight has been found.</p>
          </div>
        </div>

        {/* ------------------------------------------------------------ */}
        <div className="contact-btns hidden md:block">
          <SearchContactButtons
            togglePopup={togglePopup}
            handleNewMessagesWithContent={handleNewMessagesWithContent}
            flightData={flightData}
            isPopupOpen={isPopupOpen}
          />
        </div>
      </div>

      {/* -------------------------------------------------- */}
      <div className="flex-row justify-center hidden w-full gap-8 p-5 mt-5 text-center text-white bottom-infos xl:flex lg:gap-16">
        {bottomCertificationData.map((_item, _in) => (
          <div
            className="flex flex-col items-center content-center justify-center gap-2 info-item xs:gap-5"
            key={_in}
          >
            <Image
              className="inline w-auto h-6 sm:h-6"
              src={_item.src}
              width={50}
              height={50}
              alt={_item.title}
            />
            <span className="">{_item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
// box-shadow: 0px 3px 20px 0px #0000000D;

export default SearchResult;
