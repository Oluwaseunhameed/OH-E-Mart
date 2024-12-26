"use client"
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import Image from "next/image";

export default function page() {
  return (    
    <div className="bg-white dark:bg-custom-gray-800">
        <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
          <Heading title="About Us" className="px-4 md:text-sm" textColor="text-gray-800" />
          <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="flex flex-col md:flex-row w-full p-12 space-x-8">
        {/* Image (Left Column) */}
        <div className="w-full md:w-1/2 flex justify-end items-end">
          <Image
            src="/images/about.jpg"
            alt="Sample"
            width={500}
            height={300}
            className="object-contain rounded-lg"
          />
        </div>

        {/* Text Content (Right Column) */}
        <div className="w-full md:w-1/2 flex flex-col items-start gap-4 p-4 leading-loose">
          <h2 className="text-3xl font-semibold text-gray-800 dark:text-white">
            About Us
          </h2>
          <p className="text-md text-gray-600 dark:text-blue-100 pt-4">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of &quot;de Finibus Bonorum et Malorum&quot; (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, &quot;Lorem ipsum dolor sit amet..&quot;, comes from a line in section 1.10.32.
          </p>
        </div>
      </div>
    </div>
  );
}
