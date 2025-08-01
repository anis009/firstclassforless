'use client'
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
const navData = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'Offers',
    href: '/offer',
  },
  {
    title: 'How to Book',
    href: '/how-to-book',
  },
  {
    title: 'Testimonials',
    href: '/testimonials',
  },
  {
    title: 'Contact Us',
    href: '/contact-us',
  },
]
const Header = ({ isStickyNav, heroViewMode }) => {

  const pathname = usePathname()

  useEffect(() => {
    console.log('heroViewMode: ', heroViewMode)
  }, [heroViewMode])

  // ${pathname !== '/' ? ' fixed bg-sectionTitleColor top-[-110px] ' : isStickyNav ? ' sticky bg-sectionTitleColor top-[46px] ' : ' bg-transparent top-[-110px] '}
  // border-b-primaryColor text-primaryColor
  return (
    <div
      className={`header-wrapper z-[100] w-full h-auto transition-all ${pathname !== '/' || heroViewMode === 'result' ? ' fixed bg-sectionTitleColor top-[54px] ' : isStickyNav ? ' sticky bg-sectionTitleColor top-[46px] ' : ' absolute bg-transparent top-[54px]'}`}
    >
      <div className="containerr max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto hidden py-2 xl:flex flex-row items-center justify-between text-white">
        <div className="col-left menu-items">
          <ul className="flex flex-row items-center justify-center text-white font-medium text-[15px] leading--[18.29px] space-x-8 text-center">
            {navData.map((_it, _in) => (
              <li key={_in}>
                <Link  className={`relative font-bold pb-1.5 ${pathname === _it.href ? 'border-b-2 border-b-primaryColor text-primaryColor' : ''} hover:border-b-2 ${ isStickyNav ? 'border-b-white text-white' : ''} `} href={_it.href}>
                  {_it.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-right login-reg flex flex-row items-center justify-center">
          {/* <div className="login font-medium text-[15px] lg:mr-[22px] cursor-pointer">Login</div>
          <div className="register text-sm lg:px-[14px] lg:py-[10px] rounded-sm border-primaryColor bg-primaryColor text-sectionTitleColor cursor-pointer">
            Register Now
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Header;
