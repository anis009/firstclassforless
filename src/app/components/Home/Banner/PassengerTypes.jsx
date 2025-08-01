/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import React from "react";
import { FaCheck } from "react-icons/fa";
import { passengerTypes } from "./constant-data";
import classNames from "classnames";

const PassengerTypes = ({
	passengerChangeHandler,
	doneButtonHandler,
	passengerTypeHandler,
	passengerType,
	quantity,
	passengerOptionsOpen,
	passengerHandler,
	passengerValue,
	quantityHandler,
	searchBooking,
}) => {
	return (
		<>
			<div
				className={classNames(
					"pl-[20px] py-[13px]  bg-white h-[75px]  border-2 border-gray-200 rounded-sm ",
					{
						"w-full": searchBooking === true,
						// "lg:w-[165px] w-full": searchBooking === false,
						" w-full": searchBooking === false,
					}
				)}
			>
				<p className="text-[12px] text-[#202020] capitalize font-normal mb-[4px]">
					Passengers/Cabin
				</p>
				<input
					type="text"
					className="w-full capitalize outline-none lg:text-[17px] text-[14px] text-[#202020] font-semibold "
					onChange={passengerChangeHandler}
					onClick={passengerHandler}
					value={passengerValue}
				/>
			</div>
			<div
				className={classNames(
					"bg-white   pt-[16px] px-[28px] pb-[29px] xl:border-t-[4px] lg:border-t-[4px] border-t-[2px] border-t-[#F7BA00]   absolute z-50",
					{
						"open-from-destination": passengerOptionsOpen === false,
						"w-full": searchBooking === true,
						// "lg:w-[165px] w-full": searchBooking !== true,
						" w-full": searchBooking !== true,
					}
				)}
			>
				<div>
					<h3 className="opacity-80 text-neutral-800 mb-[14px] text-[13px] font-medium capitalize">
						Passengers
					</h3>
					<div className="flex items-center justify-between ">
						<button
							onClick={() => quantityHandler("minus")}
							style={{ width: "41px" }}
							className="border-2 border-yellow-200  h-[41px] flex justify-center items-center"
						>
							<img
								src="images/Home/Banner/minus.svg"
								alt=""
								width={14}
								height={2}
							/>
						</button>
						<div
							style={{
								width: "calc(100% - 82px)",
							}}
							className="text-neutral-800 text-[17px] font-semibold border-y-2 border-y-gray-300 font-['Montserrat'] capitalize  flex justify-center items-center h-[41px] w-[calc(100% - 82px)] "
						>
							<p className="text-center text-neutral-800 text-[17px] font-semibold   font-['Montserrat'] capitalize ">
								{quantity}
							</p>
						</div>
						<div
							style={{
								width: 41,
								height: 41,
							}}
							onClick={() => quantityHandler("plus")}
							className="border-2 cursor-pointer border-yellow-200 flex justify-center items-center"
						>
							<img
								src="images/Home/Banner/plus.svg"
								alt=""
								width={14}
								height={14}
							/>
						</div>
					</div>
				</div>

				<div className="mt-[24px]">
					<h3 className="opacity-80 text-neutral-800 text-[13px] font-medium capitalize pb-[19px] ">
						Cabin Class
					</h3>
					<div>
						{passengerTypes.map((item) => {
							return (
								<div key={item.name} className="flex  items-center pb-[19px]">
									<input
										type="radio"
										value={item.value}
										id={item.name}
										checked={passengerType === item.value}
										className="w-[20px] h-[20px] cursor-pointer  mr-[8px] "
										onChange={passengerTypeHandler}
										style={{
											accentColor: "#F7BA00",
										}}
									/>
									<label
										className="passenger-type-radio"
										htmlFor={item.value}
									>
										{item.name}
									</label>
								</div>
							);
						})}
					</div>
				</div>
				<div className="w-full text-right">
					<button
						className=" px-2 py-1.5 bg-[#F7BA00] rounded-sm justify-start items-center gap-1.5 inline-flex"
						onClick={doneButtonHandler}
					>
						<span className="text-xs font-semibold text-right capitalize text-neutral-800">
							Done
						</span>
						<FaCheck className="w-3 h-3" />
					</button>
				</div>
			</div>
		</>
	);
};

export default PassengerTypes;
