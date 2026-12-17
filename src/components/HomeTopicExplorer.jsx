"use client";

import { useState } from "react";
import Link from "next/link";

const TOPICS = [
  {
    id: "all",
    title: "ყველა მიმართულება",
    description:
      "გაეცანით ჩვენს სრულ არქივს — ვებ-დეველოპმენტიდან დაწყებული, UI/UX დიზაინითა და კარიერული რჩევებით დასრულებული.",
    highlights: [
      "App Router და სერვერული კომპონენტების პრაქტიკა",
      "REST API ინტეგრაცია და CRUD ოპერაციები",
      "რესპონსიული და სემანტიკური HTML სტრუქტურა",
    ],
  },
  {
    id: "nextjs",
    title: "Next.js & SSR",
    description:
      "როგორ მუშაობს Server-Side Rendering, Client Components და დინამიური მარშრუტები რეალურ პროექტებში.",
    highlights: [
      "სწრაფი პირველი ჩატვირთვა სერვერიდან",
      "loading.jsx და error.jsx საზღვრები",
      "დინამიური სეგმენტები /posts/[id] ფორმატში",
    ],
  },
  {
    id: "design",
    title: "დიზაინი და UX",
    description:
      "მარტივი, სუფთა და მობილურზე მორგებული ინტერფეისების შექმნა Tailwind CSS-ის გამოყენებით.",
    highlights: [
      "მკაფიო ტიპოგრაფია ქართული შრიფტებით",
      "მომხმარებელზე მორგებული ფორმები და უკუკავშირი",
      "ხელმისაწვდომობა და სემანტიკური ტეგები",
    ],
  },
];

export default function HomeTopicExplorer() {
  const [selectedTopicId, setSelectedTopicId] = useState("all");

  const activeTopic =
    TOPICS.find((topic) => topic.id === selectedTopicId) || TOPICS[0];

  return (
    <section
      aria-labelledby="topics-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            ინტერაქტიული გზამკვლევი (CSR)
          </span>
          <h2
            id="topics-heading"
            className="mt-1 text-2xl font-bold text-slate-900 dark:text-white"
          >
            რა თემებზე ვწერთ ბლოგზე?
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="ბლოგის თემები">
          {TOPICS.map((topic) => {
            const isSelected = topic.id === selectedTopicId;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {topic.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-slate-50 p-5 dark:bg-slate-950/60">
        <p className="text-base text-slate-700 dark:text-slate-300">
          {activeTopic.description}
        </p>

        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {activeTopic.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white p-3.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <span
                aria-hidden="true"
                className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-end">
          <Link
            href="/posts"
            className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ყველა სტატიის ნახვა →
          </Link>
        </div>
      </div>
    </section>
  );
}
