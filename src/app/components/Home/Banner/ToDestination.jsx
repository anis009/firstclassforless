/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import React, { useEffect, useState } from "react";
import classNames from "classnames";

const ToDestination = ({
	toDestinationChangeHandler,
	toDestinationHandler,
	toDestinationOpen,
	toDestinationValue,
	selectToDestination,
	toDestinationData,
	searchBooking,
	setToDestinationOpen,
}) => {
	const [width, setWidth] = useState(0);
	useEffect(() => {
		const divElement = document.getElementById("to-destination");
		const width = divElement?.offsetWidth;
		setWidth(width);
		// console.log("ds-width~", width);
	}, [width]);
	const selectToDestinationHandler = (value) => {
		selectToDestination(value);
		setToDestinationOpen(false);
	};
	return (
		<div className="airport-filter-item relative w-1/2">
			<div
				id="to-destination"
				className="w-full pl-[20px] py-[13px] h-[75px]  rounded-sm  border-2  bg-white"
			>
				<p className="text-[12px] mb-[4px] text-[#202020] capitalize font-normal">
					To
				</p>
				<input
					type="text"
					className="w-full outline-none lg:text-[17px] text-[14px] text-[#202020] font-semibold "
					onChange={toDestinationChangeHandler}
					onClick={toDestinationHandler}
					value={toDestinationValue}
				/>
			</div>

			<div>
				<span
					style={{
						// width: width,
					}}
					className={classNames("bg-[#F7BA00] xl:h-[4px] lg:h-[4px] h-[2px] w-[100%]", {
						"open-from-destination": !toDestinationOpen,
						block: toDestinationOpen,
					})}
				></span>
				<div
					className={classNames(
						"airport-list bg-white mx-w-[395px] min-w-[280px]  lg:min-w-[100%] xl:min-w-[395px] max-h-[330px] min-h-[65px] overflow-y-scroll overflow-x-hidden  absolute  right-0 z-50 border border-[#E0E0E0]",
						{
							"open-from-destination": !toDestinationOpen,
							"right-0": searchBooking,
							"md:left-0": !searchBooking,
						}
					)}
				>
					{toDestinationData.map((item, _in) => {
						return (
							<div
								className="flex justify-between px-4 py-2 bg-white cursor-pointer md:flex-row hover:bg-[#fffaeb] gap-x-2"
								onClick={() =>
									selectToDestinationHandler({
										label: item.name,
										text: item.iata,
									})
								}
								key={_in}
							>
								<div className="flex items-center md:flex-row  w-full">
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
											<strong className=" font-normal">{item.city}</strong>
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

export default ToDestination;
