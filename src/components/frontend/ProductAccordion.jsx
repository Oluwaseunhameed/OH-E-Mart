"use client";
import { useState } from "react";

export default function ProductAccordion() {
  const [activeTab, setActiveTab] = useState("detail");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      <div className="dosis border-b border-gray-200 dark:border-none text-gray-500 dark:text-blue-100 p-4 dark:bg-custom-gray-800">
        <ul
          className="flex flex-wrap -mb-px text-sm font-medium text-center"
          role="tablist"
        >
          <li className="me-2" role="presentation">
            <button
              className={`inline-block p-4 border-b-2 rounded-t-lg text-lg ${
                activeTab === "detail"
                  ? "text-white border-blue-800 bg-blue-600"
                  : "text-gray-500 dark:text-blue-100 hover:text-gray-600 border-transparent hover:border-gray-300"
              }`}
              onClick={() => handleTabClick("detail")}
            >
              Product Detail
            </button>
          </li>
          <li className="me-2 dark:text-blue-100" role="presentation">
            <button
              className={`inline-block p-4 border-b-2 rounded-t-lg text-lg ${
                activeTab === "review"
                  ? "text-white border-blue-800 bg-blue-600"
                  : "text-gray-500 dark:text-blue-100 hover:text-gray-600 border-transparent hover:border-gray-300"
              }`}
              onClick={() => handleTabClick("review")}
            >
              Review
            </button>
          </li>
        </ul>
      </div>

      {/* Tab Content */}
      <div id="default-styled-tab-content dark:bg-custom-gray-800">
        {activeTab === "detail" && (
          <div className="p-4 rounded-lg dark:bg-custom-gray-800">
            <p className="text-md text-gray-500 dark:text-blue-100">
              This is some placeholder content the{" "}
              <strong className="font-medium text-gray-800 dark:text-white">
                Product Detail tab&apos;s associated content
              </strong>
              . Clicking another tab will toggle the visibility of this one for
              the next. The tab JavaScript swaps classes to control the content
              visibility and styling.
            </p>
          </div>
        )}
        {activeTab === "review" && (
          <div className="p-4 rounded-lg dark:bg-custom-gray-800">
            <p className="text-md text-gray-500 dark:text-blue-100">
              This is some placeholder content the{" "}
              <strong className="font-medium text-gray-800 dark:text-white">
                Review tab&apos;s associated content
              </strong>
              . Clicking another tab will toggle the visibility of this one for
              the next. The tab JavaScript swaps classes to control the content
              visibility and styling.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
