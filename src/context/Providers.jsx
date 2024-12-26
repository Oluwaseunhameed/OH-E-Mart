
"use client"
import { store } from "@/redux/store"
import { ThemeProvider } from "next-themes"
import { Toaster } from "react-hot-toast"
import { Provider } from "react-redux"
import { SessionProvider } from "next-auth/react"
// import { PersistGate } from "redux-persist/integration/react";

export function Providers({ children }) {
  return (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <Toaster  position="top-center" reverseOrder={false} />
    <SessionProvider>
      <Provider store={store}>
        {/* <PersistGate loading={null} persistor={persistor}> */}
          {children}
        {/* </PersistGate> */}
      </Provider>
    </SessionProvider>
  </ThemeProvider>
  )
}