import React, { useEffect, useRef, useState } from "react";
import CarouselComponent from "./CarouselComponents";
import BannerText from "./BanerText";
import Brands from "./Brands";
import PartnerBrands from "./PartnerBrands";
import Filter from "./Filter";
import ChatIcon from "./ChatIcon";
import SearchAnimationResults from "./SearchAnimation/SearchAnimationResults";
import FilterTab from "./FilterTab";
import MoblieCertification from "./MoblieCertification";

const Banner = ({ isStickyNav, setIsStickyNav }) => {
  const bannerRef = useRef(null);
  const isStickyNavRef = useRef(false);
  isStickyNavRef.current = isStickyNav;

  useEffect(() => {
    const handleWindowScroll = (ev) => {
      if (bannerRef.current) {
        if (
          parseInt(window.scrollY) >
            parseInt(bannerRef.current.scrollHeight) + 46 &&
          isStickyNavRef.current === false
        ) {
          setIsStickyNav(true);
        } else if (
          parseInt(window.scrollY) <=
            parseInt(bannerRef.current.scrollHeight) + 46 &&
          isStickyNavRef.current === true
        ) {
          setIsStickyNav(false);
        }
      }
    };

    window.addEventListener("scroll", handleWindowScroll);

    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);

  // ${viewMode === 'result' ? ' mt-20 ' : ' lg:mt-[-4rem] '}
  // viewMode === "result" ? "hidden" : ""

  return (
    <>
      <div
        className={` h-auto min-h-[600px] lg:min-h-[800px] text-white  w-full `}
        ref={bannerRef}
        style={{
          background: `linear-gradient(rgba(0, 27, 76, 0.40), rgba(0, 27, 76, 0.40)), url('/images/Home/Banner/banner-img.png') center / cover no-repeat`,
        }}
      >
        <div
          className={`max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto text-white  flex flex-col items-center justify-center`}
        >
          <BannerText />
          <Brands />
          <FilterTab />
          <Filter />
          <CarouselComponent />
          <div className="xl:hidden block h-[30px]"></div>
          <PartnerBrands />
          {/* <ChatIcon /> */}
        </div>
      </div>
      <div className="block xl:hidden">
        <MoblieCertification />
      </div>
    </>
  );
};

export default Banner;
