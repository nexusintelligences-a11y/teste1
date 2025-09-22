import { Inter } from "next/font/google";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export { fontSans };
export const fontMono = fontSans;
export const fontHeading = fontSans;
export const fontHandwriting = fontSans;