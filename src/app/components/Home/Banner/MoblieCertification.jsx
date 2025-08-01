import React from "react";
import { bottomCertificationData } from "../../../../services/data";
import Image from "next/image";

const MoblieCertification = ({ className }) => {
	return (
		<div
			className={`certification ${className} px-5 sm:px-10 lg:px-0 bg-[#E0E0E026] w-full text-centerp-5 py-10 lg:py-14 text-[#2A43A6]`}
		>
			<div className="lg:max-w-fcfl lg:px-fcfl fcfl:px-0 mx-auto  flex flex-row justify-center gap-5 sm:gap-16 lg:gap-16 ">
				{bottomCertificationData.map((_item, _in) => (
					<div
						className="info-item flex flex-col lg:flex-row items-center content-center justify-center gap-5"
						key={_in}
					>
						<Image
							className="inline h-6 sm:h-8 w-auto"
							src={_item.src}
							width={50}
							height={50}
							alt={_item.title}
						/>
						<span className="text-sm sm:text-base text-center font-semibold">
							{_item.title}
						</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default MoblieCertification;
