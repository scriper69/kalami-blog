"use client";

import { useState } from "react";

const TABS = [
  {
    id: "story",
    label: "ბლოგის იდეა",
    heading: "რატომ შევქმენით კალამი?",
    content:
      "ეს სივრცე აერთიანებს პერსონალურ ჩანაწერებს, ტექნიკურ სტატიებსა და პრაქტიკულ გამოცდილებას. მკითხველს შეუძლია გაეცნოს ახალ მასალებს, დატოვოს კომენტარი და თავად გამოაქვეყნოს პოსტები.",
  },
  {
    id: "topics",
    label: "რუბრიკები",
    heading: "ძირითადი მიმართულებები",
    content:
      "ბლოგზე რეგულარულად ქვეყნდება მასალები JavaScript-ის, Next.js-ის, ინტერფეისების დიზაინისა და დეველოპერული კარიერის შესახებ.",
  },
  {
    id: "goals",
    label: "სამომავლო გეგმები",
    heading: "პლატფორმის განვითარება",
    content:
      "ვგეგმავთ სტატიების არქივის გაფართოებას, მეტი ავტორის მოწვევასა და მკითხველებისთვის პერსონალური კოლექციების დამატებას.",
  },
];

export default function AuthorHighlights() {
  const [activeTab, setActiveTab] = useState("story");

  const currentTab = TABS.find((tab) => tab.id === activeTab) || TABS[0];

  return (
    <section
      aria-labelledby="about-tabs-heading"
      className="rounded-md border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#1c1a17]"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-4 sm:flex-row sm:items-end dark:border-stone-800">
        <h2
          id="about-tabs-heading"
          className="text-xl font-bold text-stone-900 dark:text-stone-100"
        >
          დეტალები მოკლედ
        </h2>

        <div className="flex flex-wrap gap-4" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 pb-1 text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-orange-700 font-semibold text-stone-900 dark:border-orange-500 dark:text-white"
                  : "border-transparent text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <article className="mt-5">
        <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
          {currentTab.heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-300">
          {currentTab.content}
        </p>
      </article>
    </section>
  );
}
