import React, { useEffect } from "react";
import { IntercomProvider, useIntercom } from "react-use-intercom";
import PrivacyPolicy from "../../app/components/PrivacyPolicy/PrivacyPolicy";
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
  //   };}
  // }, [boot, hide, showNewMessage]); 
  // Dependencies array
  return (
    <div className="privacy-policy font-Montserrat lg:mt-[110px]">
      <PrivacyPolicy />
    </div>
  );
};

export default Index;
