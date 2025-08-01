"use client";
import ExclusiveBusiness from "@/app/components/Home/ExclusiveBusiness/ExclusiveBusiness";
import ServicesSections from "@/app/components/Home/ServicesSection/ServicesSections";
import Benefits from "@/app/components/Benefits/Benefits";
import FAQs from "@/app/components/Home/FAQs/FAQs";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Banner from "@/app/components/Home/Banner/Banner";
import ClientFeedback from "@/app/components/Home/ClientFeedback/ClientFeedback";
import GetInTouch from "@/app/components/GetInTouch/GetInTouch";
import { IntercomProvider, useIntercom } from 'react-use-intercom';
import BottomAds from "../app/components/BottomAds/BottomAds";


const Index = ({
	isStickyNav,
	setIsStickyNav,
	heroViewMode,
	setHeroViewMode,
}) => {
	// const { boot,isOpen, shutdown,showNewMessage, hide, show, update } = useIntercom();
	
	// useEffect(() => {
	// 	const enableIntercom = process.env.NEXT_PUBLIC_ENABLE_INTERCOM ===false;
	// 	if(enableIntercom){
	// 	// Boot Intercom and hide the messenger initially
	// 	boot();
	// 	hide();
	
	// 	// Function to handle showing a new message when Intercom is opened
	// 	const handleIntercomOpen = () => {
	// 	  // This function will be called when Intercom is opened
	// 	  showNewMessage();
	// 	// show();
	// 	};
	
	// 	// Add event listener to detect when Intercom is opened
	// 	window.Intercom('onShow', handleIntercomOpen);
	
	// 	// Cleanup function to remove the event listener
	// 	return () => {
	// 	  window.Intercom('offShow', handleIntercomOpen);
	// 	};
	// }
	//   }, [boot, hide, showNewMessage]); 
	  // Dependencies array
	
	return (
		<div className=" font-Montserrat">
			<Banner
				isStickyNav={isStickyNav}
				setIsStickyNav={setIsStickyNav}
				viewMode={heroViewMode}
				setViewMode={setHeroViewMode}
			/>
			<ExclusiveBusiness />
			<ServicesSections />
			<Benefits />
			<ClientFeedback />
			<FAQs />
			<GetInTouch />
			<BottomAds/>
		</div>
	);
};

export default Index;
