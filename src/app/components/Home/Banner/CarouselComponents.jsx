/* eslint-disable @next/next/no-img-element */
const { default: Carousel } = require("react-multi-carousel");
const { default: CustomDot } = require("./CustomDot");
const { default: Image } = require("next/image");
const { quotes } = require("./constant-data");

const CarouselComponent = () => {
	return (
		<div className="xl:mt-[72px] lg:mt-[50px] mt-[30px] w-full   lg:h-[150px] h-[120px] relative">
			<Carousel
				additionalTransfrom={0}
				customDot={<CustomDot />}
				autoPlaySpeed={5000}
				autoPlay={true}
				centerMode={false}
				className=""
				containerclassName="container"
				dotListclassName=""
				draggable
				arrows={false}
				focusOnSelect={false}
				infinite
				itemclassName=""
				keyBoardControl
				minimumTouchDrag={80}
				pauseOnHover
				renderArrowsWhenDisabled={false}
				renderButtonGroupOutside={false}
				renderDotsOutside
				responsive={{
					desktop: {
						breakpoint: {
							max: 3000,
							min: 1024,
						},
						items: 1,
					},
					mobile: {
						breakpoint: {
							max: 464,
							min: 0,
						},
						items: 1,
					},
					tablet: {
						breakpoint: {
							max: 1024,
							min: 464,
						},
						items: 1,
					},
				}}
				rewind={false}
				rewindWithAnimation={true}
				rtl={false}
				shouldResetAutoplay
				showDots
				sliderclassName=""
				slidesToSlide={1}
				swipeable
				containerClass=""
			>
				{quotes.map((item) => {
					return (
						<div
							className="lg:w-[80%] w-[95%] mx-auto lg:my-5 my-1 overflow-x-hidden"
							key={item.id}
						>
							<p className="lg:text-[22px] text-base font-Montserrat capitalize text-white text-center">
								“ {item.text} ”
							</p>
							<div className="flex mt-2 flex-row items-center justify-center w-full">
								<img
									src={item.user.img}
									alt=""
									className="lg:w-[34px] lg:h-[34px] w-[20px] h-[20px]"
								/>
								<h3 className="ml-2 lg:text-[20px] text-sm capitalize">
									{item.user.name}
								</h3>
							</div>
						</div>
					);
				})}
			</Carousel>
		</div>
	);
};

export default CarouselComponent;
