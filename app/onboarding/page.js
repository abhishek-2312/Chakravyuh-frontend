"use client";

import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import BackButton from "../../components/common/BackButton";

export default function Onboarding() {

  const [formData, setFormData] = useState({
    company: "",
    industry: "",
    product: "",
    competitors: "",
    valueProposition: "",
    website: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Profile Data:", formData);

    // later we send to backend
  };

  return (
    <DashboardLayout>

      <div className="flex items-center gap-2 mb-4 px-2">
        <BackButton />
        <h1 className="text-3xl font-bold bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Company OnBoarding</h1>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800
border border-gray-200 dark:border-gray-700 shadow-md rounded-lg p-8 max-w-xl space-y-6"
      >

        <div>
          <label className="block mb-2 font-medium">
            Company Name
          </label>

          <input
            type="text"
            name="company"
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600
bg-white dark:bg-gray-700
text-black dark:text-white"
            placeholder="Enter company name"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Industry
          </label>

          <input
            type="text"
            name="industry"
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600
bg-white dark:bg-gray-700
text-black dark:text-white"
            placeholder="FinTech, SaaS, AI..."
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Product Name
          </label>

          <input
            type="text"
            name="product"
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600
bg-white dark:bg-gray-700
text-black dark:text-white"
            placeholder="Your product"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Competitors
          </label>

          <input
            type="text"
            name="competitors"
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600
bg-white dark:bg-gray-700
text-black dark:text-white"
            placeholder="Competitor names"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Value Proposition
          </label>

          <textarea
            name="valueProposition"
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600
bg-white dark:bg-gray-700
text-black dark:text-white"
            placeholder="What makes your product unique?"
          />
        </div>

        
        <button
          type="submit"
          className="bg-linear-to-r from-purple-500 to-blue-500  text-white px-6 py-3 rounded hover:bg-gray-800"
        >
          Save Profile
        </button>

      </form>

    </DashboardLayout>
  );
}