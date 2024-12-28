import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import ForgotPasswordForm from "@/components/frontend/ForgotPasswordForm";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }
  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Forgot Password Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="flex flex-col md:flex-row px-4 py-12 gap-4 bg-white dark:bg-custom-gray-800">
        {/* <!-- Left Column --> */}
        <div className="hidden md:block w-full p-4" data-aos="flip-up" data-aos-duration="1000">
          <h3 className="text-3xl text-center font-semibold text-gray-800 text-4xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">Nice to have you here...</h3>
          <div className="w-full h-full flex justify-center">
            <Image
              src="/images/handshake.png"
              alt="Welcome User"
              width={600}
              height={300}
              className="rounded-md object contain"
              priority
            />
          </div>
        </div>

        {/* <!-- Right Column --> */}
        <div className="w-full bg-white dark:bg-custom-gray-600 dark:border-none rounded-xl border" data-aos="zoom-in" data-aos-duration="800">
          <div className="p-8 bg-white h-full dark:bg-custom-gray-600 rounded-lg shadow-md hover:shadow-md hover:shadow-blue-600 text-gray-700 bg-white/20 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-0">
            <h2 className="text-2xl font-semibold dark:text-blue-100 py-4">Forgot Password</h2>
            <ForgotPasswordForm/>
          </div>
        </div>
      </div>
    </>
  )
}