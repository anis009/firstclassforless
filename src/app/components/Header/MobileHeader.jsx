import Image from "next/image";
import React, { useState } from "react";
import MobileHeaderMenu from "./MobileHeaderMenu";

const MobileHeader = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const handleHamburgerClick = (val) => {
		setIsMobileMenuOpen(val);
	};
	return (
		<div className="mobile-header xl:hidden bg-white select-none">
			<div className="header flex flex-row items-center justify-around px-2 py-2">
				<div className="hamburger-menu cursor-pointer">
					{!isMobileMenuOpen && (
						<div
							onClick={() => handleHamburgerClick(true)}
							className="open-btn select-none"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="26"
								height="21"
								viewBox="0 0 26 21"
								fill="none"
							>
								<g clipPath="url(#clip0_319_32)">
									<rect
										width="26"
										height="21"
										fill="white"
										fillOpacity="0.01"
									/>
									<rect x="7" width="12" height="3" rx="1.5" fill="#001B4C" />
									<rect y="9" width="26" height="3" rx="1.5" fill="#001B4C" />
									<rect
										x="7"
										y="18"
										width="12"
										height="3"
										rx="1.5"
										fill="#001B4C"
									/>
								</g>
								<defs>
									<clipPath id="clip0_319_32">
										<rect width="26" height="21" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
					)}

					{isMobileMenuOpen && (
						<div
							onClick={() => handleHamburgerClick(false)}
							className="close-btn"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="26"
								height="21"
								viewBox="0 0 26 21"
								fill="none"
							>
								<rect width="26" height="21" fill="white" fillOpacity="0.01" />
								<rect
									x="6"
									y="2"
									width="22"
									height="3"
									rx="1.5"
									transform="rotate(45 6 2)"
									fill="#001B4C"
								/>
								<rect x="12" y="9" width="2" height="3" rx="1" fill="#001B4C" />
								<rect
									x="4"
									y="17.5564"
									width="22"
									height="3"
									rx="1.5"
									transform="rotate(-45 4 17.5564)"
									fill="#001B4C"
								/>
							</svg>
						</div>
					)}
				</div>
				<div className="middle-logo cursor-pointer">
					<Image
						src={"images/Header/Mobile-Logo.svg"}
						width={150}
						height={35}
						alt="FCFL Logo"
					/>
				</div>
				<div className="call-button cursor-pointer">
					<Image
						src={"images/Header/Mobile-Call-Btn.svg"}
						width={43}
						height={43}
						alt="Call Now"
					/>
				</div>
			</div>
			{isMobileMenuOpen && <MobileHeaderMenu handleHamburgerClick={handleHamburgerClick} />}
		</div>
	);
};

export default MobileHeader;
