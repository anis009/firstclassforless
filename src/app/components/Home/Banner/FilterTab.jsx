import classNames from "classnames";
import React from "react";
import { setTrip } from "../../../../redux/slices/TripSlice";
import { useDispatch, useSelector } from "react-redux";

const FilterTab = ({ howToBook }) => {
  const dispatch = useDispatch();
  const { tripType } = useSelector((state) => state.trip);

  return (
    <div className="flex justify-start w-full  xl:mb-[19px] lg:mb-[10px] xl:mt-[45px] lg:mt-[30px]  mt-[38px] mb-2  items-center">
      <div className="lg:ml-[49px] ml-6">
        <strong
          className={classNames(
            "cursor-pointer mr-4 lg:text-[17px] text-[15px] font-bold",
            {
              "text-white": tripType === "round-trip" && !howToBook,
              "text-[#001B4C]": tripType === "round-trip" && howToBook,
              "text-gray-300": tripType !== "round-trip" && !howToBook,
              "text-[#808da5]": tripType !== "round-trip" && howToBook,
            }
          )}
          onClick={() => dispatch(setTrip("round-trip"))}
        >
          Round Trip
        </strong>
      </div>
      <div>
        <strong
          className={classNames(
            "cursor-pointer mr-4 lg:text-[17px] text-[15px]  font-bold",
            {
              "text-white": tripType === "one-way-trip" && !howToBook,
              "text-[#001B4C]": tripType === "one-way-trip" && howToBook,
              "text-gray-300": tripType !== "one-way-trip" && !howToBook,
              "text-[#808da5]": tripType !== "one-way-trip" && howToBook,
            }
          )}
          onClick={() => dispatch(setTrip("one-way-trip"))}
        >
          One Way
        </strong>
      </div>
    </div>
  );
};

export default FilterTab;
