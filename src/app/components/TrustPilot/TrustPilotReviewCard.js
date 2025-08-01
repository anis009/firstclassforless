"use client";
import React from "react";
import Rating from "../Rating/Rating";
// import { Rating, Typography } from "@material-tailwind/react";

const TrustPilotReviewCard = ({ data, index }) => {
  let { averageReview, messages, quotate, clientName } = data;
  let rating =
    averageReview > 4.5 ? Math.ceil(averageReview) : Math.floor(averageReview);

  return (
    <div
      className={`card flex justify-start flex-col  bg-white px-4 py-6 gap-5 mx-3`}
    >
      <img
        src={"/images/Company/quotations.svg"}
        className="h-[25px] sm:h-[26px] w-[28px] sm:w-[30px]"
      />
      <p className="font-medium text-[15px] ms:text-[16px] leading-[22px] sm:leading-[23px] text-[#000000]">
        {quotate}
      </p>
      <div className="flex ">
        <Rating value={rating} inactiveColor="gray" activeColor="green" />
        {/* <Rating value={rating} ratedColor="green" /> */}
        <h1
          color="blue-gray"
          className="font-light text-[10px] leading-[22px] ml-2 text-[#000000]"
        >
          {averageReview} day ago
        </h1>
      </div>
      <div className="font-light text-[12px] leading-[18px] text-[#000000]">
        {messages}
      </div>
      <hr className="w-[50px] h-[1px] bg-[#D9D9D9]" />
      <div className="clientName font-bold text-[12px] leading-[19px]text-[#000000] ">
        {clientName}
      </div>
    </div>
  );
};

export default TrustPilotReviewCard;
