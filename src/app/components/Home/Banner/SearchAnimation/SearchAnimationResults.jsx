import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { use, useEffect, useState } from "react";
import SearchResult from "./SearchResult";
import SearchBooking from "./SearchBooking";
import { bottomCertificationData } from "../../../../../services/data";
import { getFlightSearch } from "../../../../../apis/airport"

const SearchAnimationResults = ({
	tripType,
	setTripType,
	searchResults,
	setSearchResults,
	searchLoading,
	setSearchLoading,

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
	setClickedOnce
}) => {
	const searchParams = useSearchParams()
	const originLocationCode = searchParams.get('from')
	const destinationLocationCode = searchParams.get('to')
	const departureDate = searchParams.get('departure')
	const arrivalDate = searchParams.get('arrival')
	const adults = searchParams.get('adults')
	const passengerType = searchParams.get('ptype')

	const fromCity = searchParams.get('fromcity')
	const toCity = searchParams.get('tocity')

	const [initLoading, setInitLoading] = useState(true);
	const [isAnimation, setIsAnimation] = useState(false);
	const [pageContent, setPageContent] = useState("animation");//result
	
	useEffect(() => {
		setInitLoading(true)
		setIsAnimation(false)

		setPageContent("animation")
		window.document.body.style.overflow = "hidden";

		setTimeout(() => {
			setIsAnimation(true);
			setInitLoading(false);
			if (originLocationCode && destinationLocationCode && departureDate && adults && passengerType) {
				initializeSearch()
			}
		}, 500);
		
	}, [originLocationCode, destinationLocationCode, departureDate, adults, passengerType])

	useEffect(() => {
		if (isAnimation && !initLoading) {
			// setTimeout(() => {
			// 	window.document.body.style.overflow = "";
			// 	setPageContent("result");
			// 	// setIsAnimation(false)
			// }, 5000);
		} else if (!initLoading) {
			// setTimeout(() => {
			// 	// setIsAnimation(false)
			// }, 500);
		}
	}, [initLoading, isAnimation]);

	useEffect(() => {
		// console.log('searchResults changed: ', searchResults)
	}, [searchResults])

	const initializeSearch = async () => {
		console.log('initializeSearch: init')
		const _body = {
			originLocationCode,
			destinationLocationCode,
			departureDate,
			adults,
			travelClass: passengerType
		}
		if (tripType === 'round-trip') {
			_body.returnDate = arrivalDate
		}
		const _results = await getFlightSearch(_body)
		setSearchResults(_results)

		console.log('initializeSearch: got result')
		setSearchLoading(false)

		window.document.body.style.overflow = "";
		setPageContent("result");


		console.log('initializeSearch: last')
	}
	

	return (
		<div
			className={`search-animation-results py-5 xl:mt-[60px] `}
			style={{
				background: `linear-gradient(rgba(0, 27, 76, 0.40), rgba(0, 27, 76, 0.40)), url('/images/Home/Banner/banner-img.png') center / cover no-repeat`,
			}}
		>
			{pageContent === "animation" ? (
				<div className="animation-wrapper text-center bg-sectionTitleColor fixed w-full h-full z-[150] top-0 overflow-hidden text-white">
					<div className="text-logo absolute left-0 top-[15%] w-full p-5">
						<div className="logo text-center">
							<Image
								className="w-[150px] h-auto inline-block"
								src={"images/Home/Banner/logo-dark.svg"}
								width={200}
								height={200}
								alt=""
							/>
						</div>
						<p className="logo-text lg:text-lg mt-5">
							We are searching for the best price options for your travel...
						</p>
					</div>

					<div
						className={`animation absolute transition-all duration-[2000ms] ${isAnimation ? "left-[100%]" : "left-[-27px]"
							} top-[50%] translate-y-[-50%]`}
					>
						<div className="plane-logo">
							<Image
								className="h-6 w-auto"
								src={"images/Home/Banner/plane-gold.svg"}
								width={50}
								height={50}
								alt=""
							/>
						</div>
						<div className="golden-line h-[2px] w-[30000px] bg-primaryColor absolute right-0 top-[50%] translate-y-[-50%] shadow-[0_0_7px_#F7BA00]"></div>
						<div className="white-line h-[2px] w-[30000px] bg-white opacity-10 absolute left-0 top-[50%] translate-y-[-50%] shadow-[0_0_7px_#FFFFFF]"></div>
					</div>

					<div className="bottom-infos absolute left-0 top-[70%] w-full text-center flex flex-col lg:flex-row justify-center gap-8 lg:gap-16 p-5">
						{bottomCertificationData.map((_item, _in) => (
							<div
								className="info-item flex items-center content-center justify-center gap-2 xs:gap-5"
								key={_in}
							>
								<Image
									className="inline h-6 sm:h-8 w-auto"
									src={_item.src}
									width={50}
									height={50}
									alt={_item.title}
								/>
								<span className="sm:text-lg">{_item.title}</span>
							</div>
						))}
					</div>
				</div>
			) : (
				<div className="search-result-container max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto xl:mt-10 sm:py-5 h-auto flex flex-col xl:flex-row  gap-6 lg:gap-8 ">
					<SearchResult
						airportInfo={{
							fromCode: originLocationCode,
							toCode: destinationLocationCode,
							fromCity,
							toCity
						}}
						searchResults={searchResults}
						setSearchResults={setSearchResults}
						searchLoading={searchLoading}

						isPopupOpen={isPopupOpen}
						setIsPopupOpen={setIsPopupOpen}
						paramData={paramData}
						setParamData={setParamData}
						flightData={flightData}

						setFlightData={setFlightData}
						togglePopup={togglePopup}
						handleNewMessagesWithContent={handleNewMessagesWithContent}

						isChatOpen={isChatOpen}
						hideChat={hideChat}
						showNewMessage={showNewMessage}
						clickedOnce={clickedOnce}
						setClickedOnce={setClickedOnce}
					/>
					<SearchBooking setTripType={setTripType} />
				</div>
			)}
		</div>
	);
};

export default SearchAnimationResults;
// lg:container px-5 sm:px-10