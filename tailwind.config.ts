import type { Config } from "tailwindcss";
import { colors, fonts } from "./lib/tokens";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors,
      fontFamily: { display: [fonts.display], body: [fonts.body] },
    },
  },
  plugins: [],
};
export default config;
