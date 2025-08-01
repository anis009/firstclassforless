import React from "react";

const HowItWorks = () => {
	return (
		<div
			className="how-it-works mt-0 xl:mt-[90px]"
			style={{
				background: ` linear-gradient(rgba(0, 27, 76, 0.40), rgba(0, 27, 76,0.4)), url('/images/howToBook/bg.png') center / cover no-repeat`,
			}}
		>
			<div className="px-2 py-10 lg:px-0">
				<h1 className=" text-center sm:leading-[87px] text-white text-[30px] md:text-[40px] lg:text-[50px]  font-bold font-['Montserrat']">
					How it Works?
				</h1>
				<p className="text-center text-white text-sm sm:text-base lg:text-xl  font-medium font-['Montserrat'] capitalize leading-6 sm:leading-9 mt-3 sm:mt-0">
					Our dedicated travel experts are currently standing by to assist you
					with any of your travel needs or concerns.
				</p>
			</div>
		</div>
	);
};

export default HowItWorks;
