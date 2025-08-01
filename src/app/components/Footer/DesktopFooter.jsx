import Image from "next/image";
import Link from "next/link";
import React from "react";

const DesktopFooter = () => {
  return (
    <div className="hidden lg:flex lg:flex-col xl:flex-row items-start justify-between space-x-0 xl:space-x-5">
      <div className="logo-desc w-full xl:w-1/3 flex flex-col items-center lg:items-start lg:justify-center text-center xl:text-left mb-10 xl:mb-0">
        <Image
          className="mb-5 mx-auto xl:mx-0"
          src={"images/Footer/Footer-Logo.svg"}
          width={224}
          height={50}
          alt="FCFL logo"
        />
        <p className="font-Montserrat text-sm lg:text-[18px] leading-[33px] px-5 lg:px-0 font-normal tracking-[0.129px] lg:mr-5">
          We invite you to join us on this exciting journey of exploration and
          luxury. Whether you{"'"}re a frequent flyer or planning a special
          trip,
          {"'"}First Class Flight For Less{"'"} is here to elevate your travel
          experience without compromising on your budget
        </p>
      </div>
      <div className="w-full xl:w-2/3 flex flex-row justify-between">
        <div className="about-us">
          <h3 className="text-2xl font-bold font-Montserrat text-primaryColor mb-9">
            About Us
          </h3>
          <ul className="flex flex-col items-start justify-start space-y-6 text-lg font-normal font-Montserrat">
            {/* <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Info.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={""}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                Legal
              </Link>
            </li> */}
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Enhanced-Security.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={"/privacy-policy"}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                Privacy Policy
              </Link>
            </li>
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Security.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={"/terms-of-condition"}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                Terms And Condition
              </Link>
            </li>
          </ul>
        </div>
        <div className="contact-us">
          <h3 className="text-2xl font-bold font-Montserrat text-primaryColor mb-9">
            Contact Us
          </h3>
          <ul className="flex flex-col items-start justify-start space-y-6 text-lg font-normal font-Montserrat">
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/call.svg"}
                width={24}
                height={24}
                alt=""
              />
              <a
                className="text-sm lg:text-[18px] leading-[33px] "
                href="tel:+13158202008"
              >
                +1 (315) 820-2008
              </a>
            </li>
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Message.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={""}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                jason@firstclassflightforless.com
              </Link>
            </li>
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Location.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={""}
                className="text-sm lg:text-[15px] fcfl:text-[18px] leading-[33px] "
              >
                111 SOMERSET ROAD #07-07 111 SOMERSET Singapore 238164
              </Link>
            </li>
          </ul>
        </div>
        <div className="follow-us">
          <h3 className="text-2xl font-bold font-Montserrat text-primaryColor mb-9">
            Follow Us
          </h3>
          <ul className="flex flex-col items-start justify-start space-y-6 text-lg font-normal font-Montserrat">
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Facebook.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={"https://www.facebook.com/firstclassflightforless"}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                Facebook
              </Link>
            </li>
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Twitter.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={"https://twitter.com/fcflight"}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                Twitter
              </Link>
            </li>
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Linkedin.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={"https://www.linkedin.com/company/first-class-flight-for-less/"}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                LinkedIn
              </Link>
            </li>
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Instagram.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={"https://www.instagram.com/fcflightfl/"}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                Instagram
              </Link>
            </li>
            <li className="flex flex-row items-center justify-start">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Pinterest.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link
                href={"https://www.pinterest.com/fcflightfl/"}
                className="text-sm lg:text-[18px] leading-[33px] "
              >
                Pinterest
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DesktopFooter;
