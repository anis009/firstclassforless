import React, { useState } from "react";
import { IoCall } from "react-icons/io5";
import { ColorRing } from "react-loader-spinner";
import PhoneInput from "react-phone-number-input";

const CallbackRequestModal = ({ flightData, isOpen, onClose }) => {
  const [phone, setPhone] = useState("");
  const [callBack, setCallBack] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setFlightData] = useState(flightData);
  const [callbackMsg, setCallBackMsg] = useState('');
  const [error, setError]= useState(false);
  const handleRequestCallBack = async () => {
    setIsLoading(true);
    // const data = {
    //   from: "Dhaka",
    //   to: "Barisal",
    //   departure: "01/03/24",
    //   arrival: "06/03/24",
    //   flight_type: "Premium", // Make sure to spell this correctly
    //   no_of_passengers: 10,
    //   travel_class: "first_class",
    //   phoneNumber: phone,
    // };
if(phone.length>11 || phone.length<10){
  setCallBack(false);
  setCallBackMsg("Phone Number Should be in between 10 to 11 length.");
  setError(true);
 
}
    setFlightData(
      {
        ...data,
        phoneNumber: phone

      }
    )

    console.log("flight", data)
    try {
      setCallBack(false);
      setIsLoading(true)
      const response = await fetch(
        "https://first-class-for-less-admin-back-end.vercel.app/api/v1/request_callback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        setCallBack(false);
        setIsLoading(false)
        setError(true);
        setCallBackMsg("Error occured! Please try again")
        throw new Error(`HTTP error! status: ${response.status}`);
      } else {
        setCallBack(true);
        setIsLoading(false)
        setError(ffalse);
        const result = await response.json();
        console.log("Success:", result);
        setCallBackMsg("Thank you. Please expect a call from us within 15 minutes.")
      }

      // Handle success response
    } catch (error) {
      setCallBack(false);
      setIsLoading(false);
      setError(true);
      console.error("Error:", error);
      // Handle errors here
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed  mx-auto inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-auto w-full z-[9999]"
      id="my-modal"
    >
      <div className="relative w-[65%]  flex flex-col lg:flex-row items-start justify-between  top-20 mx-auto px--3.5 py--8  border  shadow-lg rounded-md bg-white">
        <div
          className="absolute top-2 left-4 p-4 z-[999999] cursor-pointer"
          onClick={onClose}
        >
          {/* <button
            onClick={onClose}
            className="text-red-500 hover:text-red-700 bg-transparent rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
            type="button"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button> */}
          <img
            className="w-full h-full"
            src={"images/SearchResult/GoBack.svg"}
            alt="Go back"
          />
        </div>
        <div className="col-left w-full lg:w-1/2 lg:mr-8">
          <img
            className="w-full h-full"
            src={"images/SearchResult/customer-care.png"}
            alt="customer  care"
          />
        </div>
        <div className="col-right relative w-full lg:w-1/2 pr-4 lg:pr-12 pb-4 lg:pb-10">
          <div className="box w-full md:w-1/2 lg:w-[400px] xl:w-[500px] 2xl:w-[600px] overflow-hidden  lg:-translate-x-24 bg-white px-2 lg:px-5 2xl:px-9 py-9 mt-6 lg:mt-8 2xl:mt-12 rounded-lg">
            <h3 className="text-sm md:text-[22px] xl:text-[25px] 2xl:text-[30px] text-sectionTitleColor font-semibold mb-4">
              CALL TO SPEAK
            </h3>
            <p className="text-xs font-medium text-sectionTitleColor mb-3 lg:mb-4 2xl:mb-6">
              Live concierge available 24/7
            </p>
            <div className="w-[100%] bg-[#F7BA00] bg-opacity-10  text-center lg:py-3 2xl:py-6 lg:mb-1 2xl:mb-2 border border-[#F7BA00] rounded-sm">
              <a
                href="tel:+18886680828"
                className="callBack__call text-[#F7BA00] flex flex-row items-center justify-center space-x-2"
              >
                <IoCall size={30} />
                <span className="font-bold text-[#F7BA00] lg:text-xl 2xl:text-2xl">
                  +18886680828
                </span>
              </a>
            </div>
          </div>
          <div className="relative flex items-center justify-start lg:my-3 2xl:my-8">
            {/* <div className="flex-grow border-t border-gray-300"></div> */}
            <span className="flex-shrink mx-4 text-gray-600">Or</span>
            {/* <div className="flex-grow border-t border-gray-300"></div> */}
          </div>
          <h3 className="text-sm md:text-xl font-semibold mb-4">
            REQUEST A FREE CALLBACK
          </h3>
          <p className="my-4 text-xs font-medium">
            Get a call from travel expert and free advice within minutes
          </p>
          <div className="phone-wrapper flex flex-col items-start justify-center border-[#E0E0E0] rounded-sm bg-white">
            <PhoneInput
              international
              defaultCountry="US"
              // value={phone}
              // onChange= {setPhone}
              onChange={setPhone}
              // console.log('phone input: ', e)
              // setPhone

              placeholder="Your Phonee"
              className="form-input border rounded-l-md px-4 py-2 w-full border-r-0"
            />
            <button
              onClick={handleRequestCallBack}
              className="bg-[#001B4C] text-white flex flex-row items-center justify-center space-x-2 rounded-none px-4 lg:px-8 2xl:px-14 py-2  lg:py-3 2xl:py-5 lg:mt-3 2xl:mt-5"
            >
              <span>Send</span>{" "}
              {isLoading && (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="color-ring-loading"
                  wrapperStyle={{}}
                  wrapperClass="color-ring-wrapper"
                // colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#849b87']}
                />
              )}
            </button>
            {callBack && !error && (
              <div className="callbackSuccess text-green-900 text-lg font-bold mt-2">
                {callbackMsg} 
              </div>
            )}
            {!isLoading && !callBack && error && (
              <div className="callbackFailed text-red-900 text-lg font-bold mt-2">
                {callbackMsg} 
              </div>
            )}
          </div>

          <p className="mt-4 text-xs font-normal text-[#9F9F9F]">
            *One of our Travel Agents will call you back within the next few
            minutes. By submitting your phone number you agree to be contacted
            for travel information via automated phone and text messages. Your
            consent to receive such messages is not a condition of purchase. No
            Spam &{" "}
            <a className="font-semibold text-black" href="#">
              100% Data Safety{" "}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};


export default CallbackRequestModal