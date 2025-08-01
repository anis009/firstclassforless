const CustomDot = ({ onMove, index, onClick, active }) => {
	// onMove means if dragging or swiping in progress.
	// active is provided by this lib for checking if the item is active or not.
	return (
		<li className="" onClick={() => onClick()}>
			<button
				className={`${
					active ? "w-[23px] h-[6px] bg-yellow-600" : "w-2 h-2  bg-white"
				} mx-2 rounded-full transition-all duration-500 ease-in-out mt-4 `}
			></button>
		</li>
	);
};

export default CustomDot;
