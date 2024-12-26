import { Dosis, Plus_Jakarta_Sans } from "next/font/google"

import "@/styles/main.scss";

import Sidebar from "@/components/frontend/user/Sidebar";

export const metadata = {
  title: "OH E-MART - User Account",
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
      <div className={`${plus_jakarta_sans.variable} ${dosis.variable} antialiased`}>
      <div className="flex dark:bg-custom-gray-800 bg-white">
        {/* Sidebar Component */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 bg-white dark:bg-custom-gray-800 pl-4">
          {children}
        </main>
      </div>
    </div>
  );
}
