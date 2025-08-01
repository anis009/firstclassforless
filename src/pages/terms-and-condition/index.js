import React, { useEffect } from "react";
import HowItWorks from "../../app/components/HowToBook/HowItWorks/HowItWorks";
import Benefits from "../../app/components/Benefits/Benefits";
import GetInTouch from "../../app/components/GetInTouch/GetInTouch";
import CompanyReview from "../../app/components/CompanyReview";
import TrustPilot from "../../app/components/TrustPilot";
import { IntercomProvider, useIntercom } from "react-use-intercom";
import TermsAndConditions from "../../app/components/TermsAndCondition/TermsAndCondition";

const Index = () => {
  // const { boot, isOpen, shutdown, showNewMessage, hide, show, update } =
  //   useIntercom();

  // useEffect(() => {
  //   const enableIntercom = process.env.NEXT_PUBLIC_ENABLE_INTERCOM ===false;
	// 	if(enableIntercom){
  //   // Boot Intercom and hide the messenger initially
  //   boot();
  //   hide();

  //   // Function to handle showing a new message when Intercom is opened
  //   const handleIntercomOpen = () => {
  //     // This function will be called when Intercom is opened
  //     showNewMessage();
  //   };

  //   // Add event listener to detect when Intercom is opened
  //   window.Intercom("onShow", handleIntercomOpen);

  //   // Cleanup function to remove the event listener
  //   return () => {
  //     window.Intercom("offShow", handleIntercomOpen);
  //   };
  // }
  // }, [boot, hide, showNewMessage]); 
  // Dependencies array

  return (
    <div className="terms-and-conditions font-Montserrat lg:mt-[110px]">
      <TermsAndConditions />
    </div>
  );
};

export default Index;
