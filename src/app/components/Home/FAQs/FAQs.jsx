import React from "react";
import Image from "next/image";

const staticFAQs = [

  {
    title: `What is FirstClassFlightForLess all about?`,
    desc: `That’s a great question we don’t have the answer to. But we can point you in the right direction. Please visit VisaHQ or check with the corresponding country’s embassy website. We only book tickets and are not authorized to advise you on your necessary travel visa(s). Please be sure to check requirements before booking your flights.`,
    iconSrc: "/images/Home/FAQs/FCFL.svg",
    iconAlt: "Business Class",
  },
  {
    title: `How do manage to offer does prices?`,
    desc: `We have contracts with major airfare consolidators that have access to unpublished lower airfare rates for first and business class airfare, Or we might use frequent flyer miles to book your ticket, We will advise you beforehand.`,
    iconSrc: "/images/Home/FAQs/Price.svg",
    iconAlt: "Business Class",
  },
  {
    title: `What are the rules on these tickets?`,
    desc: `Once the ticket is issued they are in most cases non-refundable, But the dates can be changed for a fee which will be determined depending on each ticket scenario. We will disclose fees and terms to you before issuing your ticket.    `,
    iconSrc: "/images/Home/FAQs/Ticket.svg",
    iconAlt: "Business Class",
  },
  {
    title: `Will I earn frequent flyer miles on tickets and will it count towards my airline status membership level?`,
    desc: `It varies, On some tickets that we sell you will earn miles and qualifying dollars with the airline, And on some you will not, We will indicate this when quoting your airfare price.`,
    iconSrc: "/images/Home/FAQs/Ticket.svg",
    iconAlt: "Business Class",
  },
  {
    title: `Can you save on economy airfare as well?`,
    desc: `If the regular economy published fares for your route are higher than usual then we might be able to save you a bit.`,
    iconSrc: "/images/Home/FAQs/EconomyTicket.svg",
    iconAlt: "Business Class",
  },
  {
    title: `Do I need a travel visa?`,
    desc: `FirstClassFlightForLess is a unique travel agency that specializes in business class and First class tickets for discounted prices. We are generally a lot cheaper than the retail price.`,
    iconSrc: "/images/Home/FAQs/TravelVisa.svg",
    iconAlt: "Business Class",
  },
  {
    title: `Will I accrue mileage and status?`,
    desc: `You will accrue both mileage and status on most of our airfare. On some heavily discounted tickets, mileage and status are not accrued. But don’t worry. Whether you’re a medallion this, or a premiere that, or new to the game, we treat you the same.`,
    iconSrc: "/images/Home/FAQs/Mileage.svg",
    iconAlt: "Popular Flights",
  },
  {
    title: `How do I receive my ticket or confirmation and invoice?`,
    desc: `You will receive your confirmation and invoice to your email generally within 24 hours of filling out the ticket agreement form. Some airlines take longer to issue tickets, and in those cases your travel consultant will let you know.`,
    iconSrc: "/images/Home/FAQs/Invoice.svg",
    iconAlt: "Cheap Business Class",
  },
  {
    title: `Can I book over a year in advance?`,
    desc: `Technically, no. Even us industry insiders don’t have that superpower. Airlines release their schedules 11 months prior to departure. But that shouldn’t stop you from submitting a quote request. Once availability opens up, we will send you itinerary options.`,
    iconSrc: "/images/Home/FAQs/Year.svg",
    iconAlt: "Diamond",
  },
  {
    title: `How does this work?`,
    desc: `We know you’re busy! That’s why we made our booking process personable and efficient.
    Step 1: Submit a quote request or call to speak with one of our travel consultants. They will discuss exactly what you are looking for and find the best possible flights at a discounted price based on your preferences.
    
    Step 2: Once you decide on an itinerary, your consultant will send you a ticket agreement form to your email. Fill it out and we take care of the rest.
    
    Step 3: Enjoy your flight! We may not be able to participate in this step with you, but souvenirs and postcards are always welcome.`,
    iconSrc: "/images/Home/FAQs/Information.svg",
    iconAlt: "Cost Of Flying",
  },
  {
    title: `Why do I see multiple charges?`,
    desc: `Sometimes airlines bill us directly and other times they require us to use your credit card for part of or the entire fare. Do not worry, we promise the amount of all charges will not exceed the total price you agreed to.`,
    iconSrc: "/images/Home/FAQs/Charges.svg",
    iconAlt: "Flying",
  },
  {
    title: `Which payment methods do you accept?`,
    desc: `We accept any major credit card Issued from any country, Bank Transfers, Crypto Payment in USDT, BITCOIN. ETH    `,
    iconSrc: "/images/Home/FAQs/Payment.svg",
    iconAlt: "First Class",
  },
  {
    title: `What passenger information is required?`,
    desc: `When filling out the ticket agreement form, you are required to provide the following details for each passenger:

 

    Full name exactly as it appears on passport
    
    Date of Birth
    
    Gender
    
    Passport details (document number, country of issuance, expiration date)
    
     
    
    Hobbies, interests, favorite song or movie… just kidding, we only match you with flights, not people.`,
    iconSrc: "/images/Home/FAQs/Membership.svg",
    iconAlt: "Person",
  },
  {
    title: `Can I change or cancel my flight?`,
    desc: `We get it. Life happens and sometimes plans change. Most of our first and business class tickets can be changed or cancelled. Just like booking any discounted airfare, change options are subject to availability. We recommend notifying your consultant as soon as possible to provide you available options. In some rare occasions, fare rules limit the ability to change or cancel your tickets per out terms and conditions. Please inquire with your consultant regarding specific itineraries.`,
    iconSrc: "/images/Home/FAQs/Cancel.svg",
    iconAlt: "Person",
  },
  {
    title: `How are your prices so cheap?`,
    desc: `The Fly World Class team has been in the travel industry for many years. We won’t tell you how long, or that would age us and we’re not getting any younger. By using our wealth of experience, we have signed exclusive deals with major consolidators and wholesalers within the airline industry. This allows us to book first and business class airfare for our clients at a huge discount. In most cases, you will find us to be 20-50% cheaper than what you can find online. Some restrictions do apply and discounts vary by dates, origin and destination, and routing.`,
    iconSrc: "/images/Home/FAQs/Cheap.svg",
    iconAlt: "Person",
  },
  {
    title: `How far in advance should I book my ticket?`,
    desc: `We always recommend booking as soon as possible. The sooner you book your flights, the more availability we have to get you on your desired itinerary. Discounted airfare is limited to availability and waiting to book could mean you lose the low price we found you. Name the time and place, and we’ll get you there!`,
    iconSrc: "/images/Home/FAQs/Time.svg",
    iconAlt: "Person",
  },
];

const FAQs = () => {
  return (
    <div className="container-wrapper bg-[#fbfbfb] mt-5 md:mt-8 lg:mt-10 py-7 md:py-10 lg:py-20 select-text">
      <div className="max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto  exclusive-business">
        <h1 className=" text-2xl lg:text-4xl font-bold text-sectionTitleColor mb-4">
          Frequently Asked Questions
        </h1>
        <p className="faqs-header-desc text-sm lg:text-lg text-sectionTitleColor">
          Whether you&quot;re a frequent flyer or planning a special trip,
          &quot;First Class Flight For Less&quot; is here to elevate your experience
          without compromising on your budget
        </p>

        <div className="faqs-list mt-10 grid grid-cols-1 lg:grid-cols-2 gap-y-10 md:gap-4">
          {staticFAQs.map((_faq, _in) => (
            <div
              className="faqs-item flex flex-col md:flex-row md:space-x-4 space-y-3 md:space-y-0"
              key={_in}
            >
              <div className="faq-item-left ">
                <div className="left-icon w-14 h-14 border border-[#001B4C] border-opacity-10 rounded-md flex flex-shrink-0 justify-center align-middle bg-white select-none">
                  <img
                    // width={16}
                    // height={10}
                    // fill="cover"
                    className=""
                    src={_faq.iconSrc}
                    alt={_faq.iconAlt}
                  />
                </div>
              </div>
              <div className="faq-item-body">
                <h4 className="md:text-lg font-semibold text-sectionTitleColor mt-1 mb-2">
                  {_faq.title}
                </h4>
                <p className="text-sectionTitleColor text-sm md:text-base">
                  {_faq.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQs;
