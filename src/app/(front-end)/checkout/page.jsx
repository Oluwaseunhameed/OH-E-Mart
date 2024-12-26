import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import CheckoutForm from "@/components/frontend/CheckoutForm";

export default function page() {
  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading
          title="Checkout Page"
          className="px-4 md:text-sm"
          textColor="text-gray-800"
        />
        <Breadcrumbs
          px="px-4"
          className="mt-0"
          textColor="text-blue-800 dark:text-blue-300"
        />
      </div>
      <div className="bg-white dark:bg-custom-gray-800 py-8">
        <CheckoutForm />
      </div>
    </>
  )
}