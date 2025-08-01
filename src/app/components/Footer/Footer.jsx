import React from "react";
import SubscriptionSection from "./SubscriptionSection/SubscriptionSection";
import Image from "next/image";
import Link from "next/link";
import Copyright from "./Copyright/Copyright";
import { FaTwitter, FaLinkedin } from "react-icons/fa";
import {
  MdEnhancedEncryption,
  MdOutlineSecurity,
  MdOutlineEmail,
} from "react-icons/md";
import { FaCircleInfo, FaSquareFacebook } from "react-icons/fa6";
import { IoMdCall } from "react-icons/io";
import { CiLocationOn } from "react-icons/ci";
import MobileFooter from "./MobileFooter";
import DesktopFooter from "./DesktopFooter";



const Footer = () => {
  return (
    <div className="footer-wrapper relative bg-sectionTitleColor lg:pt-[200px] lg:pb-[70px] mt-[250px] lg:mt-[230px] ">
      <div className=" absolute max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto  inset-x-0 top-0 transform -translate-y-1/2 w--full lg:w-full">
        <SubscriptionSection />
      </div>
      <div className="max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto  footer-main flex flex-col lg:flex-row items-center lg:items-start justify-between text-white">
        <DesktopFooter/>
        <MobileFooter />
      </div>
      <Copyright />
    </div>
  );
};

export default Footer;
