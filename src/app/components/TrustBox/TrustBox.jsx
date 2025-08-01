import React from 'react';
const TrustBox = () => {

  const ref = React.useRef(null);
  React.useEffect(() => {

    if (window.Trustpilot) {
      console.log('trustpilot found in window')
      window.Trustpilot.loadFromElement(ref.current, true);
    }
  }, []);
  return (
    <div
      ref={ref}
      className="trustpilot-widget"
      data-template-id='54ad5defc6454f065c28af5t'
    // [ long list of data attributes...]
    >
      {/* <a href="https://www.trustpilot.com/review/example.com" target="_blank" rel="noopener">Trustpilot </a> */}
    </div>
  );
};
export default TrustBox;