/* eslint-disable @next/next/no-img-element */
import { partners } from "./constant-data";

const PartnerBrands = () => {
	return (
		<div className="lg:flex hidden items-center pb-[74px]  xl:mt-[40px] lg:mt-[30px] mt-[20px]  w-full justify-center">
			{partners.map((item) => {
				return (
					<div
						key={item.id}
						className="flex  flex-wrap  items-center mx-3 lg:my-2 mb-4 justify-center "
					>
						<img
							src={item.src}
							className="lg:w-[80px] lg:h-[30px] w-[50px] h-[30px]"
							alt=""
						/>
						<p
							className="lg:text-[16px]   text-[10px]"
							style={{ whiteSpace: "nowrap" }}
						>
							{item.text}
						</p>
					</div>
				);
			})}
		</div>
	);
};

export default PartnerBrands;
