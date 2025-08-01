/* eslint-disable @next/next/no-img-element */
// eslint-disable-next-line @next/next/no-img-element

import React from "react";

const SearchButton = ({
	handleSearch
}) => {
	return (
		<img
			src="/images/Home/Banner/search.svg"
			className="w-[70px]   h-[75px]  cursor-pointer"
			alt=""
			onClick={handleSearch}
		/>
	);
};

export default SearchButton;
