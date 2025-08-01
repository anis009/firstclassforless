"use client";
import Image from "next/image";
import Link from "next/link";

import { usePathname } from "next/navigation";

const MobileHeaderMenu = ({ handleHamburgerClick }) => {
  const pathname = usePathname();

  return (
    <div className="mobile-header-menu  mx-auto flex flex-col items-center justify-center bg-sectionTitleColor pt-10 pb-16">
      <div className="menu-items flex flex-col items-center justify-center space-y-4 text-white text-lg font-normal">
        <Link
          onClick={() => handleHamburgerClick(false)}
          className={` font-bold   ${
            pathname === "/"
              ? "border-b-2 border-b-primaryColor text-primaryColor"
              : ""
          }`}
          href={"/"}
        >
          Home
        </Link>
        <Link
          onClick={() => handleHamburgerClick(false)}
          className={` font-bold   ${
            pathname === "/how-to-book"
              ? "border-b-2 border-b-primaryColor text-primaryColor"
              : ""
          }`}
          href={"/how-to-book"}
        >
          How To Book
        </Link>
        <Link
          onClick={() => handleHamburgerClick(false)}
          className={` font-bold   ${
            pathname === "/offers"
              ? "border-b-2 border-b-primaryColor text-primaryColor"
              : ""
          }`}
          href={"/offers"}
        >
          Offers
        </Link>
        <Link
          onClick={() => handleHamburgerClick(false)}
          className={` font-bold   ${
            pathname === ""
              ? "border-b-2 border-b-primaryColor text-primaryColor"
              : ""
          }`}
          href={"/testimonials"}
        >
          Testimonials
        </Link>
        <Link
          onClick={() => handleHamburgerClick(false)}
          className={` font-bold   ${
            pathname === ""
              ? "border-b-2 border-b-primaryColor text-primaryColor"
              : ""
          }`}
          href={"/contact-us"}
        >
          Contact Us
        </Link>
      </div>
      <div className="transparent-logo mt-11 mb-16 opacity-[0.05]">
        <Image
          src={"images/Header/Mobile-Plane-Icon.svg"}
          width={150}
          height={90}
          alt="FCFL plane"
        />
      </div>
      <div className="login-reg flex flex-col items-center justify-center space-y-4">
        <div className="login text-white">Login</div>
        <div className="register text-sm font-semibold text-[#2A43A6] bg-primaryColor px-8 py-4">
          Register
        </div>
      </div>
      <div className="customer-service mt-[74px]">
        <Image
          src={"images/Header/Customer-Service.svg"}
          width={68}
          height={68}
          alt="FCFL plane"
        />
      </div>
    </div>
  );
};

export default MobileHeaderMenu;
