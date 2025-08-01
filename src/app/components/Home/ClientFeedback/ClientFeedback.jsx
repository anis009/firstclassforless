import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import PrevButtonCustom from '../../NextPrevButton/PrevButtonCustomCF'
import NextButtonCustom from '../../NextPrevButton/NextButtonCustomCF'
import Carousel from 'react-multi-carousel'
import PrevButton from '../../NextPrevButton/PrevButton'
import NextButton from '../../NextPrevButton/NextButton'
import FeedbackCard from './FeedbackCard'
import TrustBox from '../../TrustBox/TrustBox'


const staticFeedbacks = [
  {
    clientName: `Elizabeth Tan, HU`,
    feedback: `I highly recommend this team and their services . I have booked several flights and I can’t wait to book more because the value is unbeatable!! They were patient and attentive with me even though I changed my dates and destinations a few times. You won’t regret it.`,
    address: `HU`,
    profession: `Business`,
    companyName: `British Airways`,
    date: `02.08.2023`
  },
  {
    clientName: `Lyn E, SG`,
    feedback: `Jason is a superstar! He is knowledgeable, helpful and gets the best prices!!!! Highly recommend his services!`,
    address: `SG`,
    profession: `First Class`,
    companyName: `American Airlines`,
    date: `01.05.2023`
  },
  {
    clientName: `Allan, US`,
    feedback: `Jason was excellent. I had several changes to my itinerary and he was always ready to be of service and very patient. He found me perfect routes and I believe I saved several hundred dollars by booking with FCFL.`,
    profession: `Business`,
    address: `US`,
    companyName: `British Airways`,
    date: `26.07.2022`
  },
  {
    clientName: `Michael Rosenberg, US`,
    feedback: `Jason was patient and provided us with many flight options. He answered our questions and we felt comfortable moving forward with him and FCFL.`,
    address: `US`,
    profession: `Business`,
    companyName: `Turkish Airlines`,
    date: `15.01.2024`
  },
  {
    clientName: "Darrell Hill, US",
    feedback: "Our reservations agent Precious was indeed precious. He provided extraordinary service over a period of days, getting us remarkably low fares for a very complex round-the-world trip.",
    address: "US",
    profession: "Technology",
    companyName: "Tech Innovations Inc.",
    date: "20.02.2024"
  },
  // {
  //   clientName: "Rita",
  //   feedback: "Kudos to Alex for providing exceptional service. His attention to detail.",
  //   address: "London - Paris",
  //   profession: "Finance",
  //   companyName: "Global Finance Solutions",
  //   date: "10.03.2024"
  // },
  // {
  //   clientName: "Santiago",
  //   feedback: "Elena has exceeded our expectations with her creativity and skill.",
  //   address: "Miami - Barcelona",
  //   profession: "Creative",
  //   companyName: "Artistic Creations Studio",
  //   date: "05.04.2024"
  // },
]
const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4
  },
  tablet: {
    breakpoint: { max: 1024, min: 540 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 540, min: 0 },
    items: 1
  }
};

const getNumberOfVisibleSlide = (_screenWidth) => {
  if (_screenWidth > 3000) {
    return 5
  } else if (_screenWidth > 1024) {
    return 4
  } else if (_screenWidth > 540) {
    return 2
  }

  return 1
}


const ClientFeedback = ({ mt = 'mt-5'}) => {
  const [contentViewType, setContentViewType] = useState('carousel')
  const [isPrevDisabled, setIsPrevDisabled] = useState(true)
  const [isNextDisabled, setIsNextDisabled] = useState(false)
  const [numberOfVisibleSlide, setNumberOfVisibleSlide] = useState(() => {
    if (typeof window !== "undefined") {
			getNumberOfVisibleSlide(window.innerWidth)
		}
		return 3
  });
  const [screenWidth, setScreenWidth] = useState(() => {
		if (typeof window !== "undefined") {
			return window.innerWidth;
		}
		return 0;
	});

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
		if (typeof window !== "undefined") {
			window.addEventListener("resize", handleResize);

			return () => {
				window.removeEventListener("resize", handleResize);
			};
		}
  }, []);
  
  useEffect(() => {
    // console.log('screenWidth: ', screenWidth)
    setNumberOfVisibleSlide(getNumberOfVisibleSlide(screenWidth))
  }, [screenWidth])

	const handleResize = () => {
		if (typeof window !== "undefined") {
			setScreenWidth(window.innerWidth);
		}
  };

  return (
    <div className={`max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto client-feedbacks py-7 md:py-10 lg:py-20 select-none mt-2 lg:${mt}`}>
      <div className="client-fd-header">
        <h1 className='mx-auto font-bold text-[22px] lg:text-5xl text-primaryColor md:mb-2 text-center'>What Clients Say</h1>
        <h1 className='mx-auto font-bold text-[22px] lg:text-5xl text-primaryColor md:mb-2 text-center xl:mb-10'>About Us</h1>
      </div>
      <p className="header-desc sm:text-lg md:text-xl text-sectionTitleColor text-center mt-5">
        Outstanding Reputation on Trustpilot: Countless Reviews Singing Praises of Excellence
      </p>

      <div className="trustpilot text-center grid justify-center items-center my-8">
        {/* <TrustBox /> */}
        <Image
          width={0}
          height={0}
          className='h-8 md:h-12 w-auto mx-auto'
          src='/images/Home/Trustpilot/trustpilot.svg'
          alt='Trustpilot'
        />
        <Image
          width={0}
          height={0}
          className='h-8 md:h-12 w-auto mt-3 mx-auto'
          src='/images/Home/Trustpilot/trustpilot-rating.svg'
          alt='Trustpilot Rating'
        />
      </div>


      <div className={`carousel-container relative ${contentViewType === 'grid' ? 'h-0 hidden' : ''} `}>

        <PrevButtonCustom
          prevRef={prevRef}
          disabled={isPrevDisabled}
        />
        <NextButtonCustom
          nextRef={nextRef}
          disabled={isNextDisabled || staticFeedbacks.length === 1}
        />

        <Carousel className="mx-auto mt-6 md:mt-16 feedback-client-slider relative z-0"
          //        partialVisible={false}
          swipeable={true}
          draggable={true}
          //   showDots={true}
          responsive={responsive}
          //   ssr={true} // means to render carousel on server-side.
          // infinite={true}
          //   centerMode={true}
          autoPlay={true}
          //   autoPlay={this.props.deviceType !== "mobile" ? true : false}
          autoPlaySpeed={10000}
          //   keyBoardControl={true}
          //   customTransition="all .5"
          //   transitionDuration={1000}
          //   containerClass="carousel"
          //   removeArrowOnDeviceType={["tablet", "mobile"]}
          //   deviceType={this.props.deviceType}


          dotListClass="custom-dot-list-style"
          itemClass="carousel-item-padding-40-px"
          customLeftArrow={<PrevButton prevRef={prevRef} onClick={undefined} />}
          customRightArrow={<NextButton nextRef={nextRef} onClick={undefined} />}
          beforeChange={(nextSlide) => {
            // console.log('before change staticFeedbacks.length: ', staticFeedbacks.length)
            console.log('before change nextSlide: ', nextSlide)
            setIsPrevDisabled(nextSlide === 0)
            setIsNextDisabled(nextSlide === staticFeedbacks.length - numberOfVisibleSlide)
          }}
          afterChange={(prevSlide) => {
            // console.log('after change prevSlide: ', prevSlide)
          }}
        // renderButtonGroupOutside
        >
          {staticFeedbacks?.map((data, index) => (
            <FeedbackCard key={index} data={data} index={index} />
          ))}

        </Carousel>

      </div>

      <div className={`feedbak-all grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-5 ${contentViewType === 'grid' ? '' : 'h-0 hidden'}`}>
        {staticFeedbacks?.map((data, index) => (
          <FeedbackCard key={index} data={data} index={index} />
        ))}
      </div>


      <div className="show-all-wrapper flex flex-row items-center justify-center mt-[62px]">
        <div
          onClick={() => setContentViewType(contentViewType === 'carousel' ? 'grid' : 'carousel')}
          className="show-all px-[34px] py-1 lg:py-2 bg-primaryColor hover:bg-white text-white hover:text-primaryColor border-primaryColor  font-medium text-lg lg:text-xl rounded-md border cursor-pointer transition-all"
        >
          {contentViewType === 'carousel' ? 'Show All' : 'Show Slider'}
        </div>
      </div>

    </div>

  )
}

export default ClientFeedback