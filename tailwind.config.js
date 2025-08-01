const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      container: {
        center: true, // centers the container
        padding: "2rem",
      },
      screens: {
        fcfl: "1540px", // Custom breakpoint
      },
      maxWidth: {
        fcfl: "1440px", // Custom max-width of 1440px
      },
      padding: {
        fcfl: "8%", // Custom padding of 8%
      },
      fontFamily: {
        Montserrat: ["Montserrat", "sans-serif"],
        Poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primaryColor: "#F7BA00", // Gold
        sectionTitleColor: "#001B4C", // Dark Navy
        sectionSubTitleColor: "#001B4C", // Dark Navy
        smallTitleColor: "##002B72", // Navy
        headerItemColor: "#2A43A6",
        phoneNumberColor: "#F65F19", // Dark Gold
        exclusiveActiveTab: "rgba(247, 186, 0, 0.15)",
        customRed: "#F65F19", // Red
      },

      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        // 'exclusiveActiveTab': 'rgba(247, 186, 0, 0.15)',
      },
      rotate: {
        "minus-45": "-45deg", // Add a custom rotation
      },
    },
  },
  plugins: [],
});
