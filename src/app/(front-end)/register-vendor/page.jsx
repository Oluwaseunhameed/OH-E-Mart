"use client";

import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import RegisterForm from "@/components/frontend/RegisterForm";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Page() {
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (!session) {
      router.push("/login"); // Redirect unauthenticated users to the login page
      return;
    }
    if (session.user?.role !== "ADMIN") {
      router.back(); // Navigate back for non-admin users
    }
  }, [session, router]);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Vendor Account" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row px-4 py-12 gap-4 bg-white dark:bg-custom-gray-800">
        {/* Left Column */}
        <div className="hidden md:block w-full p-4" data-aos="flip-up" data-aos-duration="1000">
          <h3 className="text-center font-bold text-4xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
            Nice to have you here...
          </h3>
          <div className="flex justify-center mt-6">
            <Image
              src="/images/handshake.png"
              alt="Welcome User"
              width={600}
              height={300}
              className="rounded-md object-contain"
              priority
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full bg-white dark:bg-custom-gray-600 rounded-xl border dark:border-none" data-aos="zoom-in" data-aos-duration="800">
          <div className="p-8 bg-white dark:bg-custom-gray-600 rounded-lg shadow-md hover:shadow-blue-600 backdrop-filter backdrop-blur-md">
            <h2 className="text-2xl font-semibold dark:text-blue-100">Create A Vendor Account</h2>
            <RegisterForm role="VENDOR" />
          </div>
        </div>
      </div>
    </div>
  );
}
