import React, { useState } from "react";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import PhoneNumberInput from "./CustomPhoneInput";
import "./getIntouch.css";

const GetInTouch = () => {
	const [name, setName] = useState("");
	const [phone, setPhone] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const handleSendMsg = () => {
		alert(
			"Your Name is: " +
				name +
				", Your Phone is: " +
				phone +
				", Your Email is: " +
				email +
				", Your Message is: " +
				message
		);
	};
	return (
		<div className="get-in-touch-wrapper max-w-fcfl px-5 md:px-fcfl fcfl:px-0 mx-auto ">
			<div className="get-in-touchw-auto p-5 py-10 md:p-8 my-16 bg-[#e0e0e033] border border-[#E0E0E0] rounded-xl ">
				<h3 className="text-[22px] lg:text-[50px] font-bold text-center text-sectionTitleColor mb-5">
					Get In Touch
				</h3>
				<p className="md:text-[20px] font-[400] leading-[23px] md:leading-9 text-sectionSubTitleColor text-center">
					Our dedicated travel experts are currently standing by to assist you
					with any
				</p>
				<p className="md:text-[20px] font-[400] leading-[23px] md:leading-9 text-sectionSubTitleColor text-center">
					{" "}
					of your travel needs or concerns.
				</p>
				<div className="left-right-col-wrapper grid grid-cols-1 md:grid-cols-2 gap-2 mt-7 md:mt-10">
					<div className="col-span-1 col-left  px-2 py-2 flex flex-row items-end justify-end">
						<div className="form-wrapper relative flex flex-col w-full md:w-[75%]">
							<form className="flex flex-col items-end w-full">
								<input
									onChange={(e) => setName(e.target.value)}
									type="text"
									value={name}
									className="my-2 px-5 py-2 border border-[#E0E0E0] rounded-sm w-full"
									name="name"
									placeholder="Your Name"
								/>

								<PhoneInput
									international
									defaultCountry="US"
									value={phone}
									onChange={setPhone}
									placeholder="Your Number"
									className=" form-input bg-white   mt-2  border rounded-sm px-2 py-2  border-[#E0E0E0]  w-full  justify-between shadow-sm  "
								/>

								<input
									onChange={(e) => setEmail(e.target.value)}
									type="email"
									className="my-2 px-5 py-2 border border-[#E0E0E0] rounded-sm w-full"
									name="email"
									value={email}
									placeholder="E-mail"
								/>
								<textarea
									onChange={(e) => setMessage(e.target.value)}
									rows={5}
									value={message}
									className="my-2 px-5 py-2 border border-[#E0E0E0] rounded-sm w-full"
									name="message"
									placeholder="Message"
								></textarea>
							</form>
							<div className="button-wrapper flex flex-row items-start justify-start mt-5">
								<button
									onClick={handleSendMsg}
									className="px-[44px] md:px-14 py-[14px] md:py-5 text-[14px] md:text-[15px] font-semibold bg-sectionTitleColor text-white rounded-sm"
								>
									Send
								</button>
							</div>
						</div>
					</div>
					<div className="col-span-1 col-right px-2 pt-5 text-sectionTitleColor">
						<h4 className="title font-extrabold text-sectionTitleColor text-[15px] uppercase mb-9">
							Need an instant quote?
						</h4>
						<p className="para-1 font-medium text-[15px]">
							Enter your information in the boxes below and
						</p>
						<p className="para-1 font-medium text-[15px] mb-4">
							one of our friendly travel experts will call you very soon
						</p>
						<p className="para-1 font-medium text-[15px]">Thank you!</p>
						<p className="para-1 font-medium text-[15px]">
							We’ll contact you momentarily.
						</p>

						<h3 className="thank-you font-extrabold text-sectionTitleColor text-[15px] uppercase mt-8">
							Customer Service
						</h3>
						<p className="phone font-medium text-[15px] mt-[14px]">
						<a href="tel:+13158202008">+1 (315) 820-2008</a>
						</p>
						<p className="email font-medium text-[15px] mt-[14px]">
						<a href="mailto:jason@firstclassflightforless.com"> jason@firstclassflightforless.com</a>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default GetInTouch;
