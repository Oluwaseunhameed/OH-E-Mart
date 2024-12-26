
import { SidebarProvider } from "@/context/backofficeContext/SidebarContext";
import Header from "@/components/backoffice/Header";
import Sidebar from "@/components/backoffice/Sidebar";
import localFont from "next/font/local";
import "@/styles/main.scss";
import MainContentWrapper from "@/components/backoffice/MainContentWrapper";
// import { Providers } from "@/context/Providers";

const geistSans = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Dashboard",
  description: "OH | E-Mart",
};

export default function RootLayout({ children }) {

  return (
    <div className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col h-screen`}>
      {/* <Providers> */}
      <SidebarProvider>
        <Header />
        <div className="flex-1 flex relative">
          {/* Sidebar */}
          <Sidebar />
          {/* Main content */}
          <MainContentWrapper>{children}</MainContentWrapper>
        </div>
      </SidebarProvider>
      {/* </Providers> */}
    </div>
  );
}
