export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          main: "#0F0F0F",
          surface: "#1E1E1E",
          modal: "#2C2C2C"
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#A0A0A0",
          tertiary: "#606060",
          placeholder: "#404040"
        },
        brand: {
          primary: "#6C63FF",
          secondary: "#FF6584"
        },
        status: {
          success: "#4CAF50",
          warning: "#FFC107",
          error: "#F44336",
          info: "#2196F3"
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: "0 4px 6px rgba(0, 0, 0, 0.3)",
        modal: "0 10px 20px rgba(0, 0, 0, 0.5)",
        floating: "0 8px 16px rgba(108, 99, 255, 0.2)"
      }
    },
  },
  plugins: [],
}
