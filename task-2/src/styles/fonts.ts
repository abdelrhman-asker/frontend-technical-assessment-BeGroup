import localFont from "next/font/local";

const inter = localFont({
  src: [
    {
      path: "../assets/fonts/inter/Inter-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/inter/Inter-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/inter/Inter-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-inter",
});

const archivoBlack = localFont({
  src: "../assets/fonts/archivo-black/ArchivoBlack-Regular.woff2",
  display: "swap",
  weight: "400",
  style: "normal",
  variable: "--font-archivo-black",
});

export { archivoBlack, inter };
