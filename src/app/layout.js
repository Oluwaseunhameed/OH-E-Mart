import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";

import { Providers } from "@/context/Providers";
import localFont from "next/font/local";
import "@/styles/main.scss";
import "aos/dist/aos.css";
import { ourFileRouter } from "./api/uploadthing/core";

// import { Html, Head, Main, NextScript } from "next/document";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "OH E-MART",
  description: "Ecommerce web app.",
};

export default async function RootLayout({ children }) {

  // Ensure that the incoming `locale` is valid
  // if (!routing.locales.includes(locale)) {
  //   notFound();
  // }

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
          <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)}/>
          <Providers>
              {children}
          </Providers>
      </body>
    </html> 
  );
}
