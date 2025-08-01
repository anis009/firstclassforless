import React, { use, useEffect, useState } from "react";
import ClientFeedback from "../../app/components/Home/ClientFeedback/ClientFeedback";
import GetInTouch from "../../app/components/GetInTouch/GetInTouch";
import Benefits from "../../app/components/Benefits/Benefits";
import SearchAnimationResults from "../../app/components/Home/Banner/SearchAnimation/SearchAnimationResults";
import MobileResultBottom from "../../app/components/Home/Banner/SearchAnimation/MobileResultBottom";
import MoblieCertification from "../../app/components/Home/Banner/MoblieCertification";
import { useSelector } from "react-redux";
import { useIntercom } from "react-use-intercom";
//  pt-10 lg:mt-10 h-[1750px] lg:h-[1600px] xl:h-[950px]  text-white  w-full
const Index = () => {
  const { boot, isOpen, shutdown, showNewMessage, hide, show, update } =
    useIntercom();

  useEffect(() => {
    const enableIntercom = process.env.NEXT_PUBLIC_ENABLE_INTERCOM === false;
    if (enableIntercom) {
      // Boot Intercom and hide the messenger initially
      boot();
      hide();

      // Function to handle showing a new message when Intercom is opened
      const handleIntercomOpen = () => {
        // This function will be called when Intercom is opened
        showNewMessage();
      };

      // Add event listener to detect when Intercom is opened
      window.Intercom("onShow", handleIntercomOpen);

      // Cleanup function to remove the event listener
      return () => {
        window.Intercom("offShow", handleIntercomOpen);
      };
    }
  }, [boot, hide, showNewMessage]);
  // Dependencies array

  const { tripType } = useSelector((state) => state.trip);
  const [searchLoading, setSearchLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [paramData, setParamData] = useState([]);
  const [flightData, setFlightData] = useState({});

  const [clickedOnce, setClickedOnce] = useState(false);

  useEffect(() => {
    boot({
      name: "Rahat",
      email: "rahat.cse5.bu@gmail.com",
      customAttributes: { custom_attribute_key: "hi Rahat" },
      company: "FCFL",
      phone: "01793257773",
      showNewMessage: "Hello Moon Vai",
    });
  }, []);

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  function handleNewMessagesWithContent() {
    // Show the Intercom chat widget with the message
    show();
    showNewMessage(paramData);

    // Set clickedOnce to true after the first click
    setClickedOnce(true);
  }

  return (
    <div
      className={`search-result-page-wrapper font-Montserrat`}
      // style={{
      //   background: `linear-gradient(rgba(0, 27, 76, 0.40), rgba(0, 27, 76, 0.40)), url('/images/Home/Banner/banner-img.png') center / cover no-repeat`,
      // }}
    >
      <SearchAnimationResults
        tripType={tripType}
        setTripType={undefined}
        searchResults={searchResults}
        setSearchResults={setSearchResults}
        searchLoading={searchLoading}
        setSearchLoading={setSearchLoading}
        isPopupOpen={isPopupOpen}
        setIsPopupOpen={setIsPopupOpen}
        paramData={paramData}
        setParamData={setParamData}
        flightData={flightData}
        setFlightData={setFlightData}
        togglePopup={togglePopup}
        handleNewMessagesWithContent={handleNewMessagesWithContent}
        isChatOpen={isOpen}
        hideChat={hide}
        showNewMessage={showNewMessage}
        clickedOnce={clickedOnce}
        setClickedOnce={setClickedOnce}
      />
      <MobileResultBottom
        className="md:hidden max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto sm:px-10 py-5 sm:py-7 md:py-10 lg:py-20 select-none"
        searchResults={searchResults}
        searchLoading={searchLoading}
        togglePopup={togglePopup}
        handleNewMessagesWithContent={handleNewMessagesWithContent}
        flightData={flightData}
        isPopupOpen={isPopupOpen}
      />
      <MoblieCertification className="xl:hidden" />
      <ClientFeedback mt={"mt-[100px]"} />
      <Benefits />
      <GetInTouch />
    </div>
  );
};

export default Index;
