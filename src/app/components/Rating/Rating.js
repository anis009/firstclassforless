// components/Rating.js

import { useState } from "react";

const Rating = ({
  activeColor = "green",
  inactiveColor = "gray",
  size = "2rem",
  readOnly = false,
  value = 5,
}) => {
  const [rating, setRating] = useState(value);
  const [hoverRating, setHoverRating] = useState(0);

  const totalStars = 5; // Maximum rating is set to 5

  const handleClick = (value) => {
    if (!readOnly) {
      setRating(value);
    }
  };

  const handleMouseOver = (value) => {
    if (!readOnly) {
      setHoverRating(value);
    }
  };

  const handleMouseOut = () => {
    if (!readOnly) {
      setHoverRating(0);
    }
  };

  const getColor = (starValue) => {
    const effectiveRating = hoverRating || rating;
    return starValue <= effectiveRating ? activeColor : inactiveColor;
  };

  return (
    <div>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={index}
            style={{
              cursor: readOnly ? "default" : "pointer",
              color: getColor(starValue),
              fontSize: size,
            }}
            onClick={() => handleClick(starValue)}
            onMouseOver={() => handleMouseOver(starValue)}
            onMouseOut={handleMouseOut}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

export default Rating;
