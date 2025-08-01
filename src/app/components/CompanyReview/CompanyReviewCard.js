import React from "react";
import Rating from "../Rating/Rating";

// import { Rating, Typography } from "@material-tailwind/react";

const CompanyReviewCard = ({ data, index }) => {
  let { logo, averageReview, comments, totalReviews, color } = data;
  let rating =
    averageReview > 4.5 ? Math.ceil(averageReview) : Math.floor(averageReview);

  return (
    <div
      className={`card-${index} flex justify-center items-center flex-col  gap-3 py-3 `}
    >
      <img src={logo} className="h-[35px]" />
      <div className="flex items-center gap-2 font-bold text-[15px] leading-[20px]">
        {/* <Rating value={rating} ratedColor={color} readonly /> */}
        <Rating
          totalStars={rating}
          activeColor={color}
          inactiveColor={color}
          readOnly={true}
        />
        <h1
          color="blue-gray"
          className="font-bold ont-bold text-[15px] leading-[20px]"
        >
          {averageReview}
        </h1>
      </div>
      <div className="font-normal text-[12px] leading-[14px]">{comments}</div>
      <div className="totalReview text-normal  text-[15px] leading-[18px]">
        <span className="font-bold">{totalReviews} +</span> reviews
      </div>
    </div>
  );
};

export default CompanyReviewCard;
