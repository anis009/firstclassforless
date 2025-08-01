/* eslint-disable @next/next/no-img-element */
import React from "react";
import { bookingSteps } from "../constant-data";
import classNames from "classnames";

const BookingSteps = () => {
	return (
		<div
			style={{
				background: "rgba(224, 224, 224, 0.15)",
			}}
			className="py-5 booking-steps-wrapper"
		>
			<div className="max-w-[1140px] xl:mx-auto  mx-[19px] my-5 md:my-10 ">
				{bookingSteps.map((item) => {
					return (
						<div
							className={classNames(
								"flex mt-[10px] relative xl:gap-[120px] lg:gap-[60px] md:gap-[30px] gap-[15px] items-center justify-self-end mb-10 md:mb-0",
								{
									"md:flex-row-reverse flex-col ": item.id % 2 === 0,
									"md:flex-row flex-col  ": item.id % 2 !== 0,
								}
							)}
							key={item.id}
						>
							<img
								src={item.img}
								className={classNames(
									"w-[160px] md:w-[200px] xl:w-[279px] h-[160px] md:h-[200px] xl:h-[279px]   items-center rounded-full"
								)}
								alt=""
							/>
							<div className="px-5 md:px-0">
								<h3
									className={classNames(
										"font-['Montserrat'] text-sectionTitleColor  text-xl md:text-2xl xl:text-3xl leading-[36.57px] font-bold text-center",
										{
											"md:text-right ": item.id % 2 === 0,
											"md:text-left  ": item.id % 2 !== 0,
										}
									)}
								>
									{item.id}. {item.heading}
								</h3>
								<h5
									style={{
										color: "rgba(0,27,76,0.8)",
									}}
									className={classNames(
										"font-['Montserrat']  text-sky-950 mt-2 md:mt-[15px] text-opacity-80 text-[14px] md:text-[18px] lg:text-[20px] font-medium leading-6 md:leading-8 lg:leading-9 text-center",
										{
											"md:text-right ": item.id % 2 === 0,
											"md:text-left  ": item.id % 2 !== 0,
										}
									)}
								>
									{item.subHeading}
								</h5>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default BookingSteps;
