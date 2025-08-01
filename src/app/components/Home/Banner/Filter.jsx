import FromDestination from "./FromDestination";
import ToDestination from "./ToDestination";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css";
import SwitchDestination from "./SwitchDestination";
import { use, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import PassengerTypes from "./PassengerTypes";
import SearchButton from "./SearchButton";
import Departure from "./Departure";
import Arrival from "./Arrival";
import classNames from "classnames";
import { useRouter } from "next/router";

import React from "react";
import { getAirports } from "../../../../apis/airport";
import moment from "moment";
import { useSelector } from "react-redux";

const Filter = ({ howToBook, searchBooking }) => {
  const { tripType } = useSelector((state) => state.trip);

  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const _originLocationCode = searchParams.get("from");
  const _destinationLocationCode = searchParams.get("to");
  const _departureDate = searchParams.get("departure");
  const _arrivalDate = searchParams.get("arrival");
  const _adults = searchParams.get("adults");
  const _passengerType = searchParams.get("ptype");

  const fromCity = searchParams.get("fromcity");
  const toCity = searchParams.get("tocity");

  const [fromDestinationOpen, setFromDestinationOpen] = useState(false);
  const [fromDestinationValue, setFromDestinationValue] = useState(
    _originLocationCode || "CCU"
  );
  const [selectedFromDestinationValue, setSelectedFromDestinationValue] =
    useState(_originLocationCode || "CCU");
  const [selectedFromCity, setSelectedFromCity] = useState(fromCity || "");
  const [toDestinationOpen, setToDestinationOpen] = useState(false);
  const [passengerOptionsOpen, setPassengerOptionsOpen] = useState(false);
  const [quantity, setQuantity] = useState(_adults ? parseInt(_adults) : 1);
  const [toDestinationValue, setToDestinationValue] = useState(
    _destinationLocationCode || "LON"
  );
  const [selectedToDestinationValue, setSelectedToDestinationValue] = useState(
    _destinationLocationCode || "LON"
  );
  const [selectedToCity, setSelectedToCity] = useState(toCity || "");
  const [departureDateOpen, setDepartureDateOpen] = useState(false);
  const [passengerValue, setPassengerValue] = useState("");
  const [passengerType, setPassengerType] = useState(
    _passengerType || "BUSINESS"
  );
  const [fromDestinationData, setFromDestinationData] = useState([]);
  const [toDestinationData, setToDestinationData] = useState([]);

  const dropdownRef = useRef(null);
  const passengerTypeRef = useRef(null);
  const departureRef = useRef(null);

  const [departureDate, setDepartureDate] = useState(
    _departureDate ? moment(_departureDate) : moment().add(1, "days")
  );
  const [arrivalDate, setArrivalDate] = useState(
    _arrivalDate ? moment(_arrivalDate) : moment().add(5, "days")
  );

  useEffect(() => {
    if (pathname === "/") {
      // the condition is temporary, have to move the data into redux for redundand api call
      handleSearchFromAirports(fromDestinationValue);
      handleSearchToAirports(toDestinationValue);
    }

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // Clicked outside the dropdown, hide it
        setToDestinationOpen(false);
        setFromDestinationOpen(false);
      }

      if (
        passengerTypeRef.current &&
        !passengerTypeRef.current.contains(event.target)
      ) {
        setPassengerOptionsOpen(false);
      }

      if (
        departureRef.current &&
        !departureRef.current.contains(event.target)
      ) {
        setDepartureDateOpen(false);
      }
    };
    // Attach the event listener when the component mounts
    document.addEventListener("click", handleClickOutside);

    // Detach the event listener when the component unmounts
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (selectedFromDestinationValue) {
      const _found = fromDestinationData.find(
        (_it) => _it.iata === selectedFromDestinationValue
      );
      if (_found) {
        setSelectedFromCity(_found.city);
      }
    }
  }, [selectedFromDestinationValue, fromDestinationData]);
  useEffect(() => {
    if (selectedToDestinationValue) {
      const _found = toDestinationData.find(
        (_it) => _it.iata === selectedToDestinationValue
      );
      if (_found) {
        setSelectedToCity(_found.city);
      }
    }
  }, [selectedToDestinationValue, toDestinationData]);

  useEffect(() => {
    setPassengerValue(`${quantity} | ${passengerType}`);
  }, [quantity, passengerType]);

  const handleSearchFromAirports = async (_key) => {
    const data = await getAirports(_key);
    if (data?.length) {
      setFromDestinationData(data);
    }
  };

  const handleSearchToAirports = async (_key) => {
    const data = await getAirports(_key);
    if (data?.length) {
      setToDestinationData(data);
    }
  };

  const selectFromDestination = (value) => {
    const { text, label } = value;
    setFromDestinationValue(text);
    setSelectedFromDestinationValue(text);
  };
  const fromDestinationHandler = () => {
    setFromDestinationOpen(true);
    setToDestinationOpen(false);
    setPassengerOptionsOpen(false);
  };
  const fromDestinationChangeHandler = (e) => {
    setFromDestinationOpen(true);
    setToDestinationOpen(false);
    setPassengerOptionsOpen(false);
    if (fromDestinationValue === selectedFromDestinationValue) {
      setSelectedFromDestinationValue("");
    }
    const _value = e.target.value;
    setFromDestinationValue(_value);
    if (_value && _value.length >= 3) {
      handleSearchFromAirports(_value);
    }
  };
  const fromDestinationBlurHandler = () => {
    setFromDestinationOpen(false);
  };

  const selectToDestination = (value) => {
    const { text, label } = value;
    setToDestinationValue(text);
    setSelectedToDestinationValue(text);
  };

  const toDestinationHandler = () => {
    setToDestinationOpen(true);
    setFromDestinationOpen(false);
    setPassengerOptionsOpen(false);
  };
  const toDestinationChangeHandler = (e) => {
    setToDestinationOpen(true);
    setFromDestinationOpen(false);
    setPassengerOptionsOpen(false);

    if (toDestinationValue === selectedToDestinationValue) {
      setSelectedToDestinationValue("");
    }
    const _value = e.target.value;
    setToDestinationValue(_value);
    if (_value && _value.length >= 3) {
      handleSearchToAirports(_value);
    }
  };

  const switchHandler = () => {
    const temp1 = fromDestinationValue;
    const temp2 = toDestinationValue;
    setToDestinationValue(temp1);
    setFromDestinationValue(temp2);

    const _temp1 = selectedFromDestinationValue;
    const _temp2 = selectedToDestinationValue;
    setSelectedToDestinationValue(_temp1);
    setSelectedFromDestinationValue(_temp2);

    setToDestinationOpen(false);
    setFromDestinationOpen(false);
    setPassengerOptionsOpen(false);
  };
  const passengerChangeHandler = (event) => {
    setPassengerOptionsOpen(true);
  };
  const passengerHandler = () => {
    setPassengerOptionsOpen(true);
  };
  const departureChangeHandler = (event) => {
    setDepartureDateOpen(true);
  };
  const departureHandler = () => {
    setDepartureDateOpen(true);
  };
  const passengerTypeHandler = (e) => {
    setPassengerType(e.target.value);
  };
  const quantityHandler = (value) => {
    if (value === "minus" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    } else if (value === "plus") {
      setQuantity((prev) => prev + 1);
    }
  };
  const doneButtonHandler = () => {
    setPassengerOptionsOpen(false);
  };
  // console.log(fromDestinationOpen);

  const handleFlightSearch = () => {
    if (!selectedFromDestinationValue) {
      alert("Please Select From Destination");
      return;
    }
    if (!selectedToDestinationValue) {
      alert("Please Select To Destination");
      return;
    }

    let _query = {
      from: selectedFromDestinationValue,
      to: selectedToDestinationValue,
      departure: departureDate.format("YYYY-MM-DD"),
      arrival: null,
      adults: quantity,
      ptype: passengerType,
    };

    console.log("trip-type-filter~", tripType);
    if (tripType === "round-trip") {
      _query = {
        ..._query,
        arrival: arrivalDate.format("YYYY-MM-DD"),
      };
    }

    if (selectedFromCity) {
      _query.fromcity = selectedFromCity;
    }
    if (selectedToCity) {
      _query.tocity = selectedToCity;
    }

    router.replace({
      pathname: "/search-results",
      query: _query,
    });
  };

  const SearchBookingButton = () => {
    return (
      <div
        className="my-6"
        onClick={() => {
          handleFlightSearch();
        }}
      >
        <button className="w-full px-2 py-5 rounded-[3px] bg-sectionTitleColor text-white">
          Update Search
        </button>
      </div>
    );
  };

  return (
    <div
      className={classNames(
        "  grid  grid-cols-1  justify-center rounded-md    lg:mx-auto  z-50 relative  text-black items-center",
        {
          "bg-[#FAFAFA] mb-[30px]": howToBook === true,
          "bg-white ": howToBook !== true,
          "xl:grid-cols-3 xl:gap-[30px] fcfl:gap-[45px]  w-full  fcfl:px-[55px] xl:px-[40px] lg:px-[30px] px-[20px] fcfl:py-[40px] xl:py-[30px] py-[20px]":
            searchBooking !== true,
          "grid-cols-1 w-full ": searchBooking === true,
        }
      )}
    >
      <div
        className="airport-filter-container relative  flex h-[75px]"
        ref={dropdownRef}
      >
        {/* from destination */}
        <FromDestination
          selectFromDestination={selectFromDestination}
          fromDestinationOpen={fromDestinationOpen}
          fromDestinationChangeHandler={fromDestinationChangeHandler}
          fromDestinationHandler={fromDestinationHandler}
          fromDestinationValue={fromDestinationValue}
          fromDestinationData={fromDestinationData}
          setFromDestinationData={setFromDestinationData}
          searchBooking={searchBooking}
          setFromDestinationOpen={setFromDestinationOpen}
        />
        <SwitchDestination switchHandler={switchHandler} />
        <ToDestination
          selectToDestination={selectToDestination}
          toDestinationValue={toDestinationValue}
          toDestinationOpen={toDestinationOpen}
          toDestinationHandler={toDestinationHandler}
          toDestinationChangeHandler={toDestinationChangeHandler}
          setToDestinationData={setToDestinationData}
          toDestinationData={toDestinationData}
          tripType={tripType}
          setToDestinationOpen={setToDestinationOpen}
          searchBooking={searchBooking}
        />
      </div>
      <div className="w-full">
        <Departure
          departureDateOpen={departureDateOpen}
          departureChangeHandler={departureChangeHandler}
          departureHandler={departureHandler}
          departureRef={departureRef}
          tripType={tripType}
          searchBooking={searchBooking}
          startDate={departureDate}
          setStartDate={setDepartureDate}
          endDate={arrivalDate}
          setEndDate={setArrivalDate}
        />
      </div>

      <div
        className={classNames(
          "flex flex-row items-center lg:gap-[20px] xl:gap-[30px] fcfl:gap-[45px]",
          {
            "xl:mt-0 mt-[20px] lg:mr-0 ": searchBooking !== true,
            "mt-[20px]": searchBooking === true,
          }
        )}
      >
        <div ref={passengerTypeRef} className="relative w-full ">
          <PassengerTypes
            passengerChangeHandler={passengerChangeHandler}
            doneButtonHandler={doneButtonHandler}
            passengerTypeHandler={passengerTypeHandler}
            passengerType={passengerType}
            quantity={quantity}
            passengerOptionsOpen={passengerOptionsOpen}
            passengerHandler={passengerHandler}
            passengerValue={passengerValue}
            quantityHandler={quantityHandler}
            passengerTypeRef={passengerTypeRef}
            searchBooking={searchBooking}
          />
        </div>
        {!searchBooking && <SearchButton handleSearch={handleFlightSearch} />}
      </div>
      {searchBooking && <SearchBookingButton />}
    </div>
  );
};

export default Filter;
