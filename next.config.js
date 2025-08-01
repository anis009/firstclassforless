/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: false,
  images: {
    domains: ["pics.avs.io", "www.avcodes.co.uk", "www.gstatic.com"],
  },
  env: {
    ENVIRONMENT: "PROD",
    API_URL_DEV: "http://localhost:5000/api/v1",
    API_URL_PROD:
      "https://first-class-for-less-admin-back-end.vercel.app/api/v1",
    // API_URL_PROD: 'https://firstclassflightforless.com/api/v1'
  },
};

module.exports = nextConfig;
