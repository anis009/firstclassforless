import React from "react";

const ExclusiveOfferTabs = () => {
  return (
    <div className="exclusive-offer-tabs-wrapper">
      <section className="exclusive-offer-tab-section mx-auto flex flex-row items-start justify-between mt-6 lg:mt-10">
        <div className="left-tab-list">
          <div className="exclusive-offer-tabs hidden uppercase xl:flex flex-row flex-wrap items-center justify-center space-x-5 lg:space-x-9 2xl:space-x-10">
            <div className=" relative all-offers font-Montserrat font-semibold text-lg text-sectionSubTitleColor cursor-pointer">
              All Offers
              <span className="absolute -bottom-2.5 left-0 h-[2px] w-[50%] bg-sectionTitleColor"></span>
            </div>
            <div className="europe font-Montserrat font-semibold text-lg text-sectionSubTitleColor cursor-pointer">
              Europe
            </div>
            <div className="oceania font-Montserrat font-semibold text-lg text-sectionSubTitleColor cursor-pointer">
              Oceania
            </div>
            <div className="middle-east font-Montserrat font-semibold text-lg text-sectionSubTitleColor cursor-pointer">
              Middle East
            </div>
            <div className="Africa font-Montserrat font-semibold text-lg text-sectionSubTitleColor cursor-pointer">
              Africa
            </div>
            <div className="india-isc font-Montserrat font-semibold text-lg text-sectionSubTitleColor cursor-pointer">
              India & ISC
            </div>
            <div className="asia font-Montserrat font-semibold text-lg text-sectionSubTitleColor cursor-pointer">
              Asia
            </div>
          </div>
          {/* for mobile version */}
          <div className=" xl:hidden mobile-filter relative">
            <select className="font-Montserrat font-semibold text-sm md:text-base lg:text-lg text-sectionSubTitleColor">
              <option className="relative uppercase" value={'All Offers'}>ALL OFFERS
              </option>
              <option value={'Europe'}>Europe</option>
              <option value={'Oceania'}>Oceania</option>
              <option value={'Middle East'}>Middle East</option>
              <option value={'Africa'}>Africa</option>
              <option value={'India & ISC'}>India & ISC</option>
              <option value={'Asia'}>Asia</option>
            </select>
            <span className="absolute -bottom-2.5 left-0 h-[2px] w-[50%] bg-sectionTitleColor"></span>
          </div>
        </div>
        <div className="right-sort-by">
          <select className="font-Montserrat font-semibold text-sm md:text-base lg:text-lg text-sectionSubTitleColor">
            <option value="" disabled selected>
              TOP CITIES:
            </option>
            <option value="top-cities">Top Cities</option>
          </select>

        </div>
      </section>
    </div>
  );
};

export default ExclusiveOfferTabs;
