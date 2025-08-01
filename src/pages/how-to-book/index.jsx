import React, { useEffect } from "react";
import HowItWorks from "../../app/components/HowToBook/HowItWorks/HowItWorks";
import BookingFilter from "../../app/components/HowToBook/BookingFilter/BookingFilter";
import BookingSteps from "../../app/components/HowToBook/BookingSteps/BookingSteps";
import Benefits from "../../app/components/Benefits/Benefits";
import GetInTouch from "../../app/components/GetInTouch/GetInTouch";
import Filter from "../../app/components/Home/Banner/Filter";
import RequestCallBack from "../../app/components/HowToBook/RequestCallBack/RequestCallBack";
import FilterTab from "../../app/components/Home/Banner/FilterTab";


const Index = () => {
	// const { boot,isOpen, shutdown,showNewMessage, hide, show, update } = useIntercom();
	
	// useEffect(() => {
	// 	const enableIntercom = process.env.NEXT_PUBLIC_ENABLE_INTERCOM ;
	// 	console.log(enableIntercom);
	// 	if(enableIntercom){
	// 	// Boot Intercom and hide the messenger initially
	// 	boot();
	// 	hide();
	
	// 	// Function to handle showing a new message when Intercom is opened
	// 	const handleIntercomOpen = () => {
	// 	  // This function will be called when Intercom is opened
	// 	  showNewMessage();
	// 	};
	
	// 	// Add event listener to detect when Intercom is opened
	// 	window.Intercom('onShow', handleIntercomOpen);
	
	// 	// Cleanup function to remove the event listener
	// 	return () => {
	// 	  window.Intercom('offShow', handleIntercomOpen);
	// 	};}
	//   }, [boot, hide, showNewMessage]);
	   // Dependencies array
	return (
		<div className="how-to-book-page lg:mt--[110px]">
			<HowItWorks />
			<BookingSteps />
			<RequestCallBack />
			<div className=" max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto">
				<FilterTab howToBook={true} />
				<Filter howToBook={true} />
			</div>
			<Benefits />
			<GetInTouch />
		</div>
	);
};

export default Index;
