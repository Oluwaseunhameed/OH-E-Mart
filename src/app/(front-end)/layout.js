import { Dosis, Plus_Jakarta_Sans } from "next/font/google"
import "@/styles/main.scss";
import MainHeader from "@/components/frontend/mainHeader/MainHeader";
import TopNav from "@/components/frontend/TopNav";
import { ScreenSizeProvider } from "@/context/ScreenSizeContext";
import Footer from "@/components/frontend/Footer";
import ScrollToTopButton from "@/components/frontend/ScrollToTopButton";

export const metadata = {
  title: "OH E-MART",
  description: "Ecommerce web app.",
};

const dosis = Dosis({
  subsets: ["latin"],
  variable: "--font-dosis",
  weight: ["200", "300", "400", "500", "600", "700", "800"]
})

const plus_jakarta_sans = Plus_Jakarta_Sans({
  subsets: ["vietnamese"],
  variable: "--font-jakarta",
  weight: ["200", "300", "400", "500", "600", "700", "800"]
})

export default function RootLayout({ children }) {
  return (
      <div
        className={`${plus_jakarta_sans.variable} ${dosis.variable} antialiased`}
      >
          <ScreenSizeProvider>
            <TopNav />
            <MainHeader/>
            {children}
            <Footer />
            <ScrollToTopButton />
          </ScreenSizeProvider>
      </div>
  );
}
