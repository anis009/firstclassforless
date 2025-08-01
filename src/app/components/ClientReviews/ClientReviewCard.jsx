import React from "react";

const ClientReviewCard = ({ data, index }) => {

  const {
    clientName,
    feedback,
    address,
    profession,
    companyName,
    date,
  } = data
  
  
  return (
    <div className={`feedback-card-${index} border border-primaryColor rounded-md h-[95%] mx-4 text-center p-4 grid grid-rows-[auto_1fr_auto] self-start relative `} key={index} >
      <h3 className="card-title  uppercase my-3 font-bold text-[15px] leading-[30px] ">{clientName}</h3>
      <p className="card-desc text-[16px] text-black leading-[28px] mb-3">{feedback}</p>
      <div className="card-footer mb-4">
        <p className="text-sm my-2 text-[#888888]">{address} | <span className="text-[#001B4C]">{profession}</span></p>
        <p className="text-sm text-[#888888]">{companyName} | {date}</p>
      </div>
      <div className="bottom-design absolute -bottom-3 w-5/6 h-3 left-[50%] translate-x-[-50%] border-x border-b border-primaryColor rounded-b-md"></div>
    </div>
  );
};

export default ClientReviewCard;


