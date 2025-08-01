import React, { useState } from "react";
import CallbackRequestModal from "../../CallbackRequest/CallbackRequestModal";

const RequestCallBack = () => {
	const [isPopupOpen, setIsPopupOpen] = useState(false);

	return (
		<div className="max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto py-5 md:py-10 my-5 text-sectionTitleColor ">
			<div className="text-center">
				<span className="text-sky-950 text-base sm:text-xl md:text-3xl font-medium font-['Montserrat'] capitalize">
					We will give you a{" "}
				</span>
				<span className="text-sky-950 sm:text-3xl text-xl italic font-bold font-['Montserrat'] capitalize">
					luxury experience
				</span>
				<span className="text-sky-950 sm:text-3xl text-xl font-medium font-['Montserrat'] capitalize">
					{" "}
					like nothing else.
				</span>
			</div>
			<div className="my-2 sm:my-3 md:my-5 text-center text-sky-950 text-sm sm:text-base md:text-xl font-medium font-['Montserrat'] capitalize leading-9">
				CALL TO BOOK NOW
			</div>
			<p className="text-center text-sky-950 text-[25px] md:text-[40px] lg:text-[50px]  font-medium font-['Montserrat'] capitalize">
				<a href="tel:+1(315) 820-2008">+1 (315) - 820 - 2008</a>
			</p>
			<div className=" my-5 md:my-10 text-center">
				<button
					onClick={() => setIsPopupOpen(true)}
					className="text-center text-sky-950 text-sm sm:text-base md:text-xl font-semibold font-['Montserrat']  px-10 py-2 sm:py-3.5 md:py-4.5  bg-primaryColor rounded-[5px] justify-center items-center gap-2.5 inline-flex capitalize leading-9"
				>
					Request Callback
				</button>
			</div>

			<CallbackRequestModal
        flightData={{}}
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(!isPopupOpen)}
      />
		</div>
	);
};

export default RequestCallBack;
