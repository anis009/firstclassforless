import Image from "next/image";
import React from "react";

const InternationalDestinations = () => {
  return (
    <div className="international-destinations-wrapper">
      <div className="international-destinations max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mt-5 lg:mt-10 mx-auto">
        <h3 className="capitalize text-center text-[22px] md:text-[30px] lg:text-[50px] font-bold font-Montserrat text-sectionTitleColor ">
          Explore international destinations
        </h3>
        <p className="capitalize text-center font-Montserrat text-sectionSubTitleColor text-sm lg:text-[22px] leading-6 font-normal mt-7">{`Whether it's Europe, India, Asia, the Middle East, or beyond, choose the destination that captivates you the most!`}</p>
        <div className="relative w-full h-[500px] md:h-[600px] lg:h-[800px] mt-10 md:mt-12 lg:mt-16">
          <Image
            className=""
            src={"images/Offers/Explore-Map.svg"}
            layout="fill"
            alt="FCFL Exlpore Map"
            objectFit="cover" // Optional: could be 'contain', 'cover', etc.
            objectPosition="center" // Optional: alignment of the image
          />
        </div>
      </div>
    </div>
  );
};

export default InternationalDestinations;
