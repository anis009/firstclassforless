import Head from "next/head";
import { ReduxProvider } from "@/redux/provider";
import "../app/globals.css";
import Header from "@/app/components/Header/Header";
import Footer from "@/app/components/Footer/Footer";
import TopBar from "@/app/components/Header/TopBar";
import MobileHeader from "@/app/components/Header/MobileHeader";
import { useEffect, useState } from "react";
import Script from "next/script"; // Import the Script component
import { IntercomProvider } from "react-use-intercom";
import React from "react";
import BottomAds from "../app/components/BottomAds/BottomAds";

export default function MyApp({ Component, pageProps }) {
  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout || ((page) => page);
  const enableIntercom = process.env.NEXT_PUBLIC_ENABLE_INTERCOM;
  const [isStickyNav, setIsStickyNav] = useState(false);
  const [heroViewMode, setHeroViewMode] = useState("banner");

  return enableIntercom
    ? getLayout(
        <ReduxProvider>
          <>
            <Head>
              <link
                href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap"
                rel="stylesheet"
              />
              <link
                href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
                rel="stylesheet"
              />

              {/* <!-- Google Tag Manager --> */}
              <Script />

              {/* Google Tag Manager */}
              <script
                dangerouslySetInnerHTML={{
                  __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5PPPK82R');`,
                }}
              />
              {/* End Google Tag Manager */}
            </Head>
            <MobileHeader />
            <TopBar isStickyNav={isStickyNav} heroViewMode={heroViewMode} />
            <Header isStickyNav={isStickyNav} heroViewMode={heroViewMode} />
            <Component
              {...pageProps}
              isStickyNav={isStickyNav}
              setIsStickyNav={setIsStickyNav}
              heroViewMode={heroViewMode}
              setHeroViewMode={setHeroViewMode}
            />
            <BottomAds />
            {/* TrustBox script */}
            <Script
              src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
              strategy="lazyOnload"
              async
            />
            {/* Zoho SalesIQ Script */}
            {/* <Script
					strategy="afterInteractive"
					id="zsiqchat"
				>{`
					var $zoho=$zoho || {};$zoho.salesiq = $zoho.salesiq || {widgetcode: "siq5c91fa0844849ca55d7714b412c20ebfc17cf61a731801cbf253cbbde4d18fca", values:{},ready:function(){}};
					var d=document;s=d.createElement("script");s.type="text/javascript";s.id="zsiqscript";s.defer=true;s.src="https://salesiq.zohopublic.com/widget";t=d.getElementsByTagName("script")[0];t.parentNode.insertBefore(s,t);
				`}</Script> */}

            <Script
              src={`https://static.hotjar.com/c/hotjar-3890215.js?sv=6`}
              strategy="afterInteractive" // Ensures the script loads after the page becomes interactive
              onLoad={() => {
                window.hj =
                  window.hj ||
                  function () {
                    (window.hj.q = window.hj.q || []).push(arguments);
                  };
                window._hjSettings = { hjid: 3890215, hjsv: 6 };
                // Any other onLoad actions you want to perform
              }}
            />
            <Footer />
          </>
        </ReduxProvider>
      )
    : getLayout(
        <ReduxProvider>
          <>
            <Head>
              <link
                href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap"
                rel="stylesheet"
              />
              <link
                href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
                rel="stylesheet"
              />

              {/* <!-- Google Tag Manager --> */}
              <Script />

              {/* Google Tag Manager */}
              <script
                dangerouslySetInnerHTML={{
                  __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5PPPK82R');`,
                }}
              />
              {/* End Google Tag Manager */}
            </Head>
            <MobileHeader />
            <TopBar isStickyNav={isStickyNav} heroViewMode={heroViewMode} />
            <Header isStickyNav={isStickyNav} heroViewMode={heroViewMode} />
            <Component
              {...pageProps}
              isStickyNav={isStickyNav}
              setIsStickyNav={setIsStickyNav}
              heroViewMode={heroViewMode}
              setHeroViewMode={setHeroViewMode}
            />
            <BottomAds />
            {/* TrustBox script */}
            <Script
              src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
              strategy="lazyOnload"
              async
            />

            <Script
              src={`https://static.hotjar.com/c/hotjar-3890215.js?sv=6`}
              strategy="afterInteractive" // Ensures the script loads after the page becomes interactive
              onLoad={() => {
                window.hj =
                  window.hj ||
                  function () {
                    (window.hj.q = window.hj.q || []).push(arguments);
                  };
                window._hjSettings = { hjid: 3890215, hjsv: 6 };
                // Any other onLoad actions you want to perform
              }}
            />
            <Footer />
          </>
        </ReduxProvider>
      );
}
