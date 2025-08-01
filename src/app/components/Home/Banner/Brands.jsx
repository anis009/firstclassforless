/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { brandImages } from "./constant-data";

const Brands = () => {
	return (
		<>
			<div className="lg:flex lg:flex-wrap grid grid-rows-2  grid-cols-4 w-full xl:mt-[40px] lg:mt-[20px] mt-[15px] lg:gap-0 gap-3   items-center xl:justify-between justify-center">
				{brandImages.map((item) => {
					return (
						<img
							src={item.src}
							alt=""
							className="lg:w-[120px] w-auto  lg:px-3 px-2  lg:h-[50px]"
							key={item.id}
						/>
					);
				})}
			</div>
			<div className="block lg:hidden">
				<h3 className="text-[12px] leading-[18px] text-center text-white font-semibold">
					And Many More
				</h3>
			</div>
		</>
	);
};

export default Brands;
