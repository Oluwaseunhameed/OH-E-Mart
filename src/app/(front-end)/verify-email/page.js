import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import { authOptions } from "@/lib/authOptions";
import { Info } from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function VerifyEmail() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="dark:bg-custom-gray-800 bg-white">
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Verify Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="container max-w-3xl mx-auto p-8 flex justify-center">
        {/* Alert Container */}
        <div 
          id="alert-additional-content-1" 
          className="w-full p-6 mb-6 text-gray-700 border border-blue-600 rounded-lg bg-blue-50 dark:bg-custom-gray-600 dark:text-blue-50 dark:border-blue-600 text-center"
          role="alert"
        >
          {/* Alert Icon and Title */}
          <div className="flex items-center justify-center space-x-2">
            <Info className="flex-shrink-0 w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span className="sr-only">Info</span>
            <h3 className="text-xl font-medium text-center text-blue-800 dark:text-blue-100">Email Sent! Kindly verify your email</h3>
          </div>

          {/* Alert Content / Additional Info */}
          <div className="mt-4 text-md text-center text-gray-800 dark:text-gray-300">
            Thank you for creating an account with Us, we have sent you an email verification link. Kindly check in your inbox and click on the click to complete the onboarding process.
          </div>
        </div>
      </div>
    </div>
  )
}
