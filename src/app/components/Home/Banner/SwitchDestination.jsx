import Image from "next/image";
import React from "react";

const SwitchDestination = ({ switchHandler }) => {
	return (
		<div
			onClick={switchHandler}
			className="absolute top-[50%] z-50 left-[50%] -translate-x-[50%] -translate-y-[50%] cursor-pointer"
		>
			<Image
				src="/images/Home/Banner/switch.svg"
				width={30}
				height={30}
				alt=""
			/>
		</div>
	);
};

export default SwitchDestination;
