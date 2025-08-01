import React, { useEffect } from "react";
import GetInTouch from "../../app/components/GetInTouch/GetInTouch";
import RequestCallBack from "../../app/components/HowToBook/RequestCallBack/RequestCallBack";
import Benefits from "../../app/components/Benefits/Benefits";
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
    <div className="mt-[120px]">
      <GetInTouch />
      <div className="bg-[#FFF9E6]">
        <Benefits />
      </div>

      <RequestCallBack />
    </div>
  );
};

export default Index;
