import React, { useState, useEffect } from 'react';
import { flightOffers } from './DummyData';

const SocialProof = () => {
    const [randomOffer, setRandomOffer] = useState(flightOffers[0]);
    const [isVisible, setIsVisible] = useState(true);
    const [animationState, setAnimationState] = useState('slide-enter-active'); // New state to track animation
  
    useEffect(() => {
      const updateOffer = () => {
        // Trigger exit animation before updating the offer
        setAnimationState('slide-exit-active');
        setTimeout(() => {
          const randomIndex = Math.floor(Math.random() * flightOffers.length);
          setRandomOffer(flightOffers[randomIndex]);
          setAnimationState('slide-enter-active'); // Trigger enter animation after updating the offer
        }, 1000); // Match the duration of the exit animation
      };
  
      const intervalId = setInterval(updateOffer, 8000 + 1000); // Add 300ms to account for the exit animation
  
      return () => clearInterval(intervalId);
    }, []);
  
  // Function to handle the close button click

  const handleClose = () => {
    setAnimationState('slide-exit-active');
    setTimeout(() => setIsVisible(false), 1000); // Match the duration of the exit animation
  };
  // Early return if no offer has been selected yet or if not visible
  if (!randomOffer || !isVisible) return null; // Or a placeholder/loading state
return (
  <div className={`fixed bottom-5 left-5 z-50 font-sans transition-opacity duration-500 ${isVisible ? '' : 'hidden'}`}>
  <div className={`w-80 border-0 text-left z-50 box-border font-normal rounded-md shadow-lg bg-white relative cursor-pointer ${animationState}`}>
        <div className="flex items-center h-20">
          <div className="flex-none">
            <img className="max-h-20 w-24 overflow-hidden rounded-l-md object-cover" src="https://via.placeholder.com/90x75" alt="Flight Offer"/>
          </div>
          <div className="flex-grow p-5">
            <div className="text-sm text-gray-600">
              <p>{randomOffer.from} to {randomOffer.to}</p> <p>{randomOffer.clientName} - {randomOffer.discount}% discount</p>
              <small className="block mt-1 text-xs opacity-80">{randomOffer.hoursAgo} hours ago</small>
            </div>
          </div>
        </div>
        <button onClick={handleClose} className="absolute top-0 right-0 mt-2 mr-2 text-xl font-semibold">&times;</button>
      </div>
      <style jsx>{`
        .slide-enter { transform: translateY(100%); }
        .slide-enter-active { transform: translateY(-40); transition: transform 1000ms ease-out; }
        .slide-exit { transform: translateY(-40); }
        .slide-exit-active { transform: translateY(100%); transition: transform 1000ms ease-in; }
      `}</style>
    </div>
  );
};

export default SocialProof;
