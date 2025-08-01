// components/PrivacyPolicy.js

const PrivacyPolicy = () => {
    return (
      <div className="mx-auto px-5 py-8 sm:px-6 lg:px-8 max-w-screen-md">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">Privacy Policy</h2>
        <p className="text-center text-sm mb-8">Last updated: March 18, 2024</p>
  
        <div className="space-y-6">
          <p>First Class Flight for Less (FCFL, “us”, “we”, or “our”) operates the www.firstclassflightforless.com website and flight concierge service (the “Service”). This page informs you of our policies regarding the collection, use, and disclosure of Personal Information when you use our Service. First Class Flight for Less (FCFL), is committed to maintaining the privacy of personal information that you provide to us when using the FCFL website. We may make content or services from other websites including our co-branded websites available to you from links located on https://www.firstclassflightforless.com. These other websites are not subject to this Privacy Policy. We recommend that you review the privacy policy at each such website to determine how that site protects your privacy.</p>
  
          <section className="space-y-4">
            <h3 className="text-xl font-semibold">Privacy Policy Promise</h3>
            <p>While information is the cornerstone of our ability to provide superior service, our most important asset is our client’s trust. Keeping client information secure, and using it only as our clients would want us to, is a top priority for all of us at First Class Flight for Less. Here then, is our promise to our individual customers:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>We will safeguard, according to strict standards of security and confidentiality, any information our customers share with us.</li>
              <li>We will limit the collection and use of customer information to the minimum we require to deliver superior service to our customers, which includes advising our customers about our products, services, and other opportunities, and administering our business.</li>
              <li>We will permit only authorized employees, who are trained in the proper handling of customer information, to have access to that information. Employees who violate our Privacy Promise will be subject to our normal disciplinary process.</li>
              <li>We will not reveal customer information to any external organization unless we have previously informed the customer in disclosures or agreements, or are required by law.</li>
              <li>We will always maintain control over the confidentiality of our customer information. We may, however, share customer information with reputable companies when a customer has expressed an interest in their service or product. Please note that this Privacy Policy does not apply to these other company's use of customer information.</li>
              <li>Whenever we hire other organizations to provide support services, we will require them to conform to our privacy standards and to allow us to audit them for compliance.</li>
              <li>We will attempt to keep customer files complete, up-to-date, and accurate. We will tell our customers how and where to conveniently access their information (except when we’re prohibited by law) and how to notify us about errors which we will promptly correct.</li>
            </ul>
          </section>
  
          {/* Additional sections for "Information We Collect", "How We Use Information Collected", etc., can be added here in the same format. */}
  
          <section className="space-y-4">
            <h3 className="text-xl font-semibold">Comments and Questions</h3>
            <p>If you have any questions, comments, or concerns about our Privacy Policy, please contact us.</p>
          </section>
        </div>
      </div>
    );
  };
  
  export default PrivacyPolicy;
  