/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import React, { useEffect, useState } from "react";
import classNames from "classnames";

const FromDestination = ({
	selectFromDestination,
	fromDestinationOpen,
	fromDestinationChangeHandler,
	fromDestinationHandler,
	fromDestinationValue,
	setFromDestinationOpen,
	fromDestinationData,
	setFromDestinationData,
	searchBooking,
}) => {
	const [width, setWidth] = useState(0);
	useEffect(() => {
		const divElement = document.getElementById("from-destination");
		const width = divElement?.offsetWidth;
		setWidth(width);
		// console.log("ds-width~", width);
	}, [width]);

	const selectFromDestinationHandler = (value) => {
		selectFromDestination(value);
		setFromDestinationOpen(false);
	};
	

	return (
		<div className="airport-filter-item relative w-1/2">
			<div
				id="from-destination"
				className={classNames(
					"w-full bg-white from-destination rounded-sm pl-[20px] py-[13px] h-[75px]  border-2 border-r-0 border-gray-200 ",
					{
						lg: searchBooking !== true,
					}
				)}
			>
				<p className="text-[12px] text-[#202020] capitalize font-normal mb-[4px]">
					From
				</p>
				<input
					type="text"
					className="w-full outline-none lg:text-[17px] text-[14px] text-[#202020] font-semibold "
					onChange={fromDestinationChangeHandler}
					onClick={fromDestinationHandler}
					value={fromDestinationValue}
				/>
			</div>
			<div className="">
				<span
					style={{
						// width: width,
					}}
					className={classNames("bg-[#F7BA00] xl:h-[4px] lg:h-[4px] h-[2px] w-[100%]", {
						"open-from-destination": !fromDestinationOpen,
						block: fromDestinationOpen,
					})}
				></span>
				<div
					className={classNames(
						"airport-list bg-white  mx-w-[395px] min-w-[280px] lg:min-w-[100%] xl:min-w-[395px] max-h-[330px] min-h-[65px] overflow-y-scroll  overflow-x-hidden  absolute z-50 border border-[#E0E0E0]",
						{
							"open-from-destination": !fromDestinationOpen,
							"left-0": searchBooking,
						}
					)}
				>
					{fromDestinationData?.map((item, index) => {
						return (
							<div
								className="flex justify-between px-4 py-2 bg-white cursor-pointer hover:bg-[#fffaeb] "
								onClick={() =>
									selectFromDestinationHandler({
										label: item.name,
										text: item.iata,
									})
								}
								key={index}
							>
								<div className="flex items-center justify-start">
									<img
										src="/images/Home/Banner/airplane.svg"
										className="sm:w-[21px] w-[16px] sm:h-[22px] h-[17px]"
										alt={item.name}
									/>
									<div className="ml-3">
										<p className="sm:text-[16px] text-[12px] text-[#202020] capitalize font-medium">
											{item.name}
										</p>
										<p className="sm:text-[12px] text-[10px] text-[#202020] capitalize font-normal mt-1">
											<strong className="mr-2 font-normal">{item.country.name}</strong>
											<strong className="font-normal">{item.city}</strong>
										</p>
									</div>
								</div>
								<p className="text-[#F7BA00] sm:text-[16px] text-[12px] uppercase font-semibold ">
									{item.iata}
								</p>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default FromDestination;
