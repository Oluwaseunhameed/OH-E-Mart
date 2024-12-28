"use client";

import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function Page() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const items = [
    {
      question: "What is the multi vendor services?",
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: "How to buy many products at a time?",
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
      question: "Refund policy for customer",
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
      question: "Exchange policy for customer",
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
      question: "Give a way products available",
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
  ];

  return (
    <div className="bg-white dark:bg-custom-gray-800">
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Faq" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="dosis p-4 pt-12 pb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-blue-100 mb-6">
          What is Oh E - Mart services?
        </h2>
        <div className="space-y-4 dark:bg-custom-gray-600 p-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="border border-gray-300 dark:border-none rounded-md shadow-md"
            >
              <button
                className="flex justify-between dark:bg-blue-900 items-center w-full p-4 text-left text-gray-800 dark:text-blue-100 focus:outline-none"
                onClick={() => toggleAccordion(index)}
              >
                <span className="font-medium">{item.question}</span>
                {activeIndex === index ? (
                  <FaChevronUp className="text-gray-600 dark:text-blue-100" />
                ) : (
                  <FaChevronDown className="text-gray-600 dark:text-blue-100" />
                )}
              </button>
              {activeIndex === index && (
                <div className="p-4 border-t border-gray-300 dark:border-none text-gray-600 dark:text-blue-100">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
