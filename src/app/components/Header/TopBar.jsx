import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

const TopBar = ({ isStickyNav, heroViewMode }) => {

  const pathname = usePathname()
  
  return (
    <div className={`topbar-wrapper z-[100] bg-white w-full transition-all top-0 ${pathname !== '/' || heroViewMode === 'result' ? 'fixed ' : isStickyNav ? ' sticky ' : ' absolute '}`}>
      <div className="hidden topbar  containerr max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto xl:flex flex-row items-center justify-between py-3.5 font-Poppins">
        <div className="col-left logo">
          <Image
            src={"images/Header/Logo.svg"}
            width={120}
            height={80}
            alt="FLFC Logo"
          />
        </div>
        <div className="col-middle flex flex-row items-center justify-center space-x-8">
          <div className="iata-certified flex flex-row items-center justify-center space-x-2">
            <Image
              src={"images/Header/IATA.svg"}
              width={32}
              height={20}
              alt="IATA"
            />
            <div className="uppercase text-sectionTitleColor text-xs font-medium">
              IATA CERTIFIED
            </div>
          </div>
          <div className="accredited-business flex flex-row items-center justify-center space-x-2">
            <Image
              src={"images/Header/ACCREDITED BUSINESS.svg"}
              width={50}
              height={20}
              alt="ACCREDITED BUSINESS"
            />
            <div className="uppercase text-sectionTitleColor text-xs font-medium">
              ACCREDITED BUSINESS
            </div>
          </div>
          <div className="trustpilot flex flex-row items-center justify-center space-x-2">
            <Image
              src={"images/Header/Trust-Pailot.svg"}
              width={19}
              height={18}
              alt="trustpilot"
            />
            <div className="uppercase text-sectionTitleColor text-xs font-medium">
              TRUSTPILOT TOP RATED
            </div>
          </div>
        </div>
        <div className="col-right call-us flex flex-row items-center justify-between space-x-2">
          <Image
            src={"images/Header/Call-Icon.svg"}
            width={21}
            height={21}
            alt="call now"
          />
          <div className="phone-number-wrapper">
            <span className="text-[#001B4C] text-sm font-medium">Call 24/7:</span>{" "}
            <span className="text-phoneNumberColor font-semibold"><a href="tel:+13158202008">+1 (315) 820-2008</a></span>
          </div>
        </div>
      </div>
    </div>

  );
};

export default TopBar;
