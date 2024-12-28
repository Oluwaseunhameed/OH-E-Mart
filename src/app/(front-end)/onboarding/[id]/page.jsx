import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import OnboardingVendorForm from "@/components/frontend/OnboardingVendorForm"
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData"
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function page(context) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }

  let user;
  try {
    const { id } = await context.params;
    user = await getData(`users/${id}`)
    console.log(user)
  } catch (error) {
    console.log(error)
  }

  return (
    <div className="dark:bg-custom-gray-800">
      {/* Page Header */}
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Onboarding Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>

      {/* Page Content */}
      <div className="container mx-auto px-4 py-8 dark:bg-custom-gray-800">
        <div className="bg-white dark:bg-custom-gray-600 rounded-lg shadow-lg">
          {/* Form Header */}
          <div className="p-6 bg-blue-50 dark:bg-blue-900 border-b border-gray-200 dark:border-none">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Finish Setting Up Your Account</h2>
            <p className="text-sm text-gray-600 dark:text-blue-300">
              Complete the form below to provide the necessary vendor information.
            </p>
          </div>

          {/* Form Body */}
          <OnboardingVendorForm userData={user}/>
        </div>
      </div>
    </div>
  );
}
