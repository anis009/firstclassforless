import React, { createElement, useEffect, useState } from "react";
import "react-dates/lib/css/_datepicker.css";
import "react-dates/initialize";
import { DateRangePicker, DayPickerRangeControllerWrapper } from "react-dates";
import classNames from "classnames";
import { useSelector } from "react-redux";
import moment from "moment";

const Departure = ({
	departureDateOpen,
	departureChangeHandler,
	departureHandler,
	departureRef,
	searchBooking,
	startDate,
	setStartDate,
	endDate,
	setEndDate,
}) => {
	const [screenWidth, setScreenWidth] = useState(() => {
		if (typeof window !== "undefined") {
			return window.innerWidth;
		}
		return 0;
	});
	const { tripType } = useSelector((state) => state.trip);

	// const { tripType } = useSelector((state) => state.trip);
	const [focusedInput, setFocusedInput] = useState(null);
	const [selectionRange, setSelectionRange] = useState([
		{
			startDate: new Date(),
			endDate: null,
			key: "selection",
			color: "red",
		},
	]);

	// console.log(screenWidth);

	// ! for adding label of departure input
	useEffect(() => {
		const label = document.createElement("label");
		// console.log(label);
		label.innerText = "Departure";
		label.classList.add("departure-label-text");
		const dateInput = document.querySelector("#Departure");
		dateInput?.before(label);
		// console.log(dateInput);
		return () => {
			dateInput?.remove(label);
			label.classList.remove("departure-label-text");
		};
	}, [searchBooking]);
	// ! for adding label of arrival input
	useEffect(() => {
		const label = document.createElement("label");
		label.innerText = "Arrival";
		label.classList.add("arrival-label-text");
		const dateInput = document.querySelector("#Arrival");
		dateInput?.before(label);
		// console.log(dateInput);
		return () => {
			dateInput?.remove(label);
			label.classList.remove("arrival-label-text");
		};
	}, [searchBooking]);

	//! for calculating screen width
	useEffect(() => {
		if (typeof window !== "undefined") {
			window.addEventListener("resize", handleResize);

			return () => {
				window.removeEventListener("resize", handleResize);
			};
		}
	}, []);

	const handleResize = () => {
		if (typeof window !== "undefined") {
			setScreenWidth(window.innerWidth);
		}
	};

	const handleDatesChange = ({ startDate, endDate }) => {
		console.log("startDate: ", startDate);
		setStartDate(startDate);
		setEndDate(endDate);
	};

	const handleFocusChange = (focusedInput) => {
		setFocusedInput(focusedInput);
	};
	const isBeforeToday = (date) => {
		return date.isBefore(new Date(), "day");
	};

	const handleSelect = (date) => {
		console.log(date); // native Date object
	};
	// console.log("one-way-trip", tripType);
	return (
		<div
			className={classNames("relative  ", {
				"search-booking mt-[20px]": searchBooking === true,
				"xl:mt-0 mt-[20px] ": searchBooking !== true,
			})}
			ref={departureRef}
		>
			<DateRangePicker
				startDate={startDate}
				endDate={tripType !== "one-way-trip" ? endDate : null}
				onDatesChange={handleDatesChange}
				focusedInput={focusedInput}
				onFocusChange={handleFocusChange}
				startDateId="Departure"
				endDateId="Arrival"
				orientation={
					screenWidth > 600 && !searchBooking ? "horizontal" : "vertical"
				}
				numberOfMonths={tripType === "one-way-trip" ? 1 : 2}
				startDateAriaLabel="Departure"
				endDateAriaLabel="Arrival"
				disabled={tripType === "one-way-trip" ? "endDate" : ""}
				startDatePlaceholderText=""
				endDatePlaceholderText=""
				showClearDate={true}
				verticalSpacing="0"
				isOutsideRange={(date) => isBeforeToday(date)}
				// isOutsideRange={() => false} // Allow all dates
				displayFormat="DD/MM/YYYY"
				customArrowIcon={() => <p className="w-2 h-5 bg-purple-600"></p>}
			/>
		</div>
	);
};

export default Departure;
