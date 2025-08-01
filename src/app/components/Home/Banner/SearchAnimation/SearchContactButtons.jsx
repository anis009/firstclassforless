import React from 'react'
import CallbackRequestModal from '../../../CallbackRequest/CallbackRequestModal'

const SearchContactButtons = ({
  togglePopup,
  flightData,
  isPopupOpen,
  handleNewMessagesWithContent
}) => {
  return (
    <div className="search-contact-btn-wrapper">
      <div className="gap-5 result-bottom flex flex-row justify-between mt-4">
        <button
          onClick={togglePopup}
          className=" w-1/2 text-sm md:text-lg lg:text-xl font-semibold rounded-md border border-sectionTitleColor  overflow-hidden py-6  px-[10px] lg:px-5 2xl:px-8 fcfl:px-12 flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4"
        >
          <div className="col-left">
            <img src="images/SearchResult/RequestCallBack.svg" />
          </div>{" "}
          <div className="col-right flex flex-col items-center md:items-start justify-center text-center">
            <div className="font-bold text-lg text-sectionTitleColor text-center mb-2">
              Request a Free Call Back
            </div>
            <div className="font-medium text-xs fcfl:text-sm text-center">
              Unlock Savings with a Quick Call!
            </div>
          </div>
        </button>

        <button
          onClick={handleNewMessagesWithContent}
          // onClick={handleTrackEventWithMetaData}
          className=" w-1/2 text-sm md:text-lg lg:text-xl bg-[#F7BA00] font-semibold rounded-md border border-[#E0E0E0]   overflow-hidden py-6 px-[10px] lg:px-5 2xl:px-8 fcfl:px-12 flex flex-col md:flex-row items-center justify-center  space-y-4 md:space-y-0 md:space-x-4"
        >
          <div className="col-left">
            {" "}
            <img src="images/SearchResult/TalkToAgent.svg" alt="Talk To Agent" />
          </div>{" "}
          <div className="col-right flex flex-col  items-center md:items-start justify-center">
            <div className="font-bold text-lg text-sectionTitleColor mb-2">
              Talk To Our Agent
            </div>
            <div className="font-medium text-sm">
              To secure the best deal!
            </div>
          </div>
        </button>
      </div>

      <CallbackRequestModal
        flightData={flightData}
        isOpen={isPopupOpen}
        onClose={togglePopup}
      />

    </div>

  )
}

export default SearchContactButtons