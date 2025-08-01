/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
import classNames from "classnames";
import React, { useEffect, useState } from "react";
import Filter from "../../Banner/Filter";
import { bookingServices } from "../constant-data";
import { useDispatch, useSelector } from "react-redux";
import { setTrip } from "../../../../../redux/slices/TripSlice";
import Image from "next/image";
const SearchBookingTitle = () => {
	return (
		<div>
			<h1 className="text-center text-primaryColor text-base font-bold font-['Montserrat'] capitalize">
				Call us for Bookings and extra savings
			</h1>
			<h3 className="text-center text-[#585858]  mt-1.5 my-2.5 text-xs font-medium font-['Montserrat'] uppercase leading-[25px] tracking-wide">
				or request a BETTER quotation
			</h3>
		</div>
	);
};

const SearchBookingTab = ({ tabNumber, setTabNumber, setTripType }) => {
	const { tripType } = useSelector((state) => state.trip);
	const dispatch = useDispatch();

	return (
		<div className="flex items-center justify-between w-full px-3">
			<div
				className="w-1/2 cursor-pointer"
				onClick={() => dispatch(setTrip("round-trip"))}
			>
				<h3
					className={classNames(
						"text-center border-b-2 text-xs font-semibold font-['Montserrat'] uppercase  tracking-wide w-full py-2 transition-all duration-300 ease-in-out",
						{
							"text-sectionSubTitleColor border-b-sectionSubTitleColor":
								tripType === "round-trip",
							"text-gray-400 border-b-gray-400": tripType !== "round-trip",
						}
					)}
				>
					Round-Trip
				</h3>
			</div>
			<div
				className="w-1/2 cursor-pointer"
				onClick={() => dispatch(setTrip("one-way-trip"))}
			>
				<h3
					className={classNames(
						"text-center border-b-2 text-xs font-semibold font-['Montserrat'] uppercase  tracking-wide w-full py-2 transition-all duration-300 ease-in-out",
						{
							"text-sectionSubTitleColor border-b-sectionSubTitleColor":
								tripType === "one-way-trip",
							"text-gray-400 border-b-gray-400": tripType !== "one-way-trip",
						}
					)}
				>
					One-Way
				</h3>
			</div>
		</div>
	);
};



const PrivacyParagraph = () => {
	return (
		<p className="text-[#9F9F9F] text-xs my-5">
			Spam-free - Exclusive phone deals only. No obligation to buy. By sharing
			your contact information and selecting "Receive Free Quotes," you consent
			to be contacted for travel details through automated phone and text
			messages, as well as email. Your agreement to receive these messages does
			not require you to make a purchase. We value your{" "}
			<strong className="font-semibold text-sectionTitleColor">privacy</strong>.
		</p>
	);
};

const SearchBookingServices = () => {
	return (
		<div className="flex mt-8 justify-evenly items-end">
			{bookingServices.map((item) => {
				return (
					<div key={item.id}>
						<Image
							src={item.img}
							className="w-[45px] m-auto"
							alt={item.text}
							width={50}
							height={50}
						/>
						<h3 className="text-[16px] font-bold text-sectionTitleColor text-center my-3">
							{item.text}
						</h3>
						<h4 className="text-[12px] font-normal text-sectionTitleColor text-center">
							{item.subText}
						</h4>
					</div>
				);
			})}
		</div>
	);
};

const SearchBooking = ({ setTripType, classNames = 'p-0 sm:p-6 hidden md:block' }) => {
	const [tabNumber, setTabNumber] = useState(1);

	return (
		<div className={`bg-white rounded-md xl:w-1/3 ${classNames}`}>
			{/* <SearchBookingTitle /> */}
			<SearchBookingTab
				tabNumber={tabNumber}
				setTripType={setTripType}
				setTabNumber={setTabNumber}
			/>
			<br />
			<Filter searchBooking />
			
			<PrivacyParagraph />
			<SearchBookingServices />
			{/* {tabNumber === 1 && <div></div>}
			{tabNumber === 2 && <div></div>} */}
		</div>
	);
};

export default SearchBooking;
