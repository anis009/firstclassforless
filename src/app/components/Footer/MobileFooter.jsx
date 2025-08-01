import Image from "next/image";
import Link from "next/link";
import React from "react";

const MobileFooter = () => {
  return (
    <div className="lg:hidden flex flex-col items-center justify-center pt-[190px] sm:pt-[160px] lg:pt-0">
      <div className="logo-desc flex flex-col items-center">
        <Image
          className="mb-5"
          src={"images/Footer/Footer-Logo.svg"}
          width={224}
          height={50}
          alt="FCFL logo"
        />
        <p className="font-Montserrat text-sm  px-5 font-normal leading-8 tracking-[0.129px] text-center">
          We invite you to join us on this exciting journey of exploration and
          luxury. Whether you{"'"}re a frequent flyer or planning a special
          trip,
          {"'"}First Class Flight For Less{"'"} is here to elevate your travel
          experience without compromising on your budget
        </p>
      </div>
      <div className="about-follow-us w-full px-11 flex flex-row items-center justify-between mt-9 mb-11">
        <div className="about-us">
          <h3 className="text-sm lg:text-2xl font-bold font-Montserrat text-primaryColor mb-3 lg:mb-9">
            About Us
          </h3>
          <ul className="flex flex-col items-start justify-start space-y-4 lg:space-y-6 text-sm lg:text-lg font-normal font-Montserrat">
            {/* <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Info.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={""}>Legal</Link>
            </li> */}
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Enhanced-Security.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={"/privacy-policy"}>Privacy Policy</Link>
            </li>
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Security.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={"/terms-and-condition"}>Terms And Condition</Link>
            </li>
          </ul>
        </div>
        <div className="follow-us">
          <h3 className="text-sm lg:text-2xl font-bold font-Montserrat text-primaryColor mb-3 lg:mb-9">
            Follow Us
          </h3>
          <ul className="flex flex-col items-start justify-start space-y-4 lg:space-y-6 text-sm lg:text-lg font-normal font-Montserrat">
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Facebook.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={"https://www.facebook.com/firstclassflightforless"}>Facebook</Link>
            </li>
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Twitter.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={"https://twitter.com/fcflight"}>Twitter</Link>
            </li>
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Linkedin.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={"https://www.linkedin.com/company/first-class-flight-for-less/"}>LinkedIn</Link>
            </li>
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Linkedin.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={"https://www.instagram.com/fcflightfl/"}>Instagram</Link>
            </li>
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Pinterest.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={"https://www.pinterest.com/fcflightfl/"}>Pinterest</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="contact-us-wrapper w-full flex flex-row items-center justify-center">
        <div className="contact-us mb-11">
          <h3 className="text-sm lg:text-2xl font-bold font-Montserrat text-primaryColor mb-3 lg:mb-9">
            Contact Us
          </h3>
          <ul className="flex flex-col items-start justify-start  space-y-4 lg:space-y-6 text-sm lg:text-lg font-normal font-Montserrat">
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/call.svg"}
                width={24}
                height={24}
                alt=""
              />
              <a href="tel:+13158202008">+1 (315) 820-2008</a>
            </li>
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Message.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={""}>jason@firstclassflightforless.com</Link>
            </li>
            <li className="flex flex-row items-center justify-start space-x-3">
              <Image
                className="lg:mr-4"
                src={"images/Footer/Location.svg"}
                width={24}
                height={24}
                alt=""
              />
              <Link href={""}>
                111 SOMERSET ROAD #07-07 111 SOMERSET Singapore 238164
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MobileFooter;
