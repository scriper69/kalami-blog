"use client";

import { useState } from "react";

const TABS = [
  {
    id: "story",
    label: "ბლოგის იდეა",
    heading: "რატომ შევქმენით კალამი.ბლოგი?",
    content:
      "ეს პროექტი აერთიანებს პერსონალური ბლოგის სიმარტივეს და თანამედროვე Next.js App Router-ის არქიტექტურას. მომხმარებელს შეუძლია არა მხოლოდ წაიკითხოს სტატიები, არამედ თავად შექმნას, განაახლოს და წაშალოს ჩანაწერები.",
  },
  {
    id: "architecture",
    label: "SSR და CSR ბალანსი",
    heading: "სერვერისა და ბრაუზერის თანამშრომლობა",
    content:
      "მთავარი გვერდი, სტატიების საწყისი სია და ინდივიდუალური სტატიის გვერდი (/posts/[id]) იტვირთება სერვერზე (SSR), ხოლო ძიება, ფილტრაცია, CRUD ფორმები და მობილური მენიუ მუშაობს ბრაუზერში (CSR).",
  },
  {
    id: "goals",
    label: "სამომავლო გეგმები",
    heading: "პლატფორმის განვითარება",
    content:
      "შემდეგ ეტაპზე შესაძლებელია მომხმარებლის ავტორიზაციის, სურათების ატვირთვისა და მონაცემთა ბაზის (მაგალითად PostgreSQL ან Supabase) დამატება სტატიების მუდმივი შენახვისთვის.",
  },
];

export default function AuthorHighlights() {
  const [activeTab, setActiveTab] = useState("story");

  const currentTab = TABS.find((tab) => tab.id === activeTab) || TABS[0];

  return (
    <section
      aria-labelledby="about-tabs-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <h2
        id="about-tabs-heading"
        className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
      >
        პროექტის დეტალები ინტერაქტიულად
      </h2>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <article className="mt-5 rounded-xl bg-slate-50 p-5 dark:bg-slate-950/60">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          {currentTab.heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
          {currentTab.content}
        </p>
      </article>
    </section>
  );
}
