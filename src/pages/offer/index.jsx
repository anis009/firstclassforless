import React, { useEffect } from 'react';
import OfferHeroSlider from '../../app/components/Offers/OfferHeroSlider/OfferHeroSlider';
import Benefits from '../../app/components/Benefits/Benefits';
import OfferExclusiveDeals from '../../app/components/Offers/OfferExclusiveDeals/OfferExclusiveDeals';
import InternationalDestinations from '../../app/components/Offers/InternationalDestinations/InternationalDestinations';
import ClientFeedback from '../../app/components/Home/ClientFeedback/ClientFeedback';
import GetInTouch from '../../app/components/GetInTouch/GetInTouch';
import OfferHeroSection from '../../app/components/Offers/OfferHeroSlider/OfferHeroSection';
import { IntercomProvider, useIntercom } from "react-use-intercom";
const Index = () => {
//   const { boot,isOpen, shutdown,showNewMessage, hide, show, update } = useIntercom();
	
// 	useEffect(() => {
// 		const enableIntercom = process.env.NEXT_PUBLIC_ENABLE_INTERCOM ===false;
// 		if(enableIntercom){
// 		// Boot Intercom and hide the messenger initially
// 		boot();
// 		hide();
	
// 		// Function to handle showing a new message when Intercom is opened
// 		const handleIntercomOpen = () => {
// 		  // This function will be called when Intercom is opened
// 		  showNewMessage();
// 		};
	
// 		// Add event listener to detect when Intercom is opened
// 		window.Intercom('onShow', handleIntercomOpen);
	
// 		// Cleanup function to remove the event listener
// 		return () => {
// 		  window.Intercom('offShow', handleIntercomOpen);
// 		};}
// 	  }, [boot, hide, showNewMessage]); 
	  // Dependencies array
  return (
    <div className="offer-page mt-5  xl:mt-36 font-Montserrat">
      <OfferHeroSection/>
      <OfferExclusiveDeals />
      <InternationalDestinations />
      <Benefits />
      <ClientFeedback />
      <GetInTouch />
    </div>
  );
};

export default Index;