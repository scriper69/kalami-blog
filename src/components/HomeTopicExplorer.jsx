"use client";

import { useState } from "react";
import Link from "next/link";

const TOPICS = [
  {
    id: "all",
    title: "ყველა თემა",
    description:
      "გაეცანით ჩვენს არქივს — ვებ-დეველოპმენტიდან დაწყებული, ინტერფეისების დიზაინითა და პრაქტიკული რჩევებით დასრულებული.",
    highlights: [
      "Next.js და React-ის პრაქტიკული მაგალითები",
      "REST API-სთან მუშაობა და სტატიების მართვა",
      "სუფთა, წაკითხვადი და მარტივი HTML სტრუქტურა",
    ],
  },
  {
    id: "nextjs",
    title: "Next.js და კოდი",
    description:
      "სტატიები სერვერული და კლიენტური კომპონენტების, დინამიური მარშრუტებისა და აპლიკაციის წარმადობის შესახებ.",
    highlights: [
      "სწრაფი ჩატვირთვა და მონაცემების წამოღება",
      "შეცდომებისა და ჩატვირთვის გვერდების დამუშავება",
      "დინამიური ბმულები თითოეული პოსტისთვის",
    ],
  },
  {
    id: "design",
    title: "დიზაინი",
    description:
      "როგორ შევქმნათ მოსახერხებელი ინტერფეისი, რომელიც კარგად იკითხება როგორც კომპიუტერზე, ისე ტელეფონში.",
    highlights: [
      "ქართული ტიპოგრაფია და სწორი ინტერვალები",
      "მარტივი და გასაგები ფორმები",
      "მობილურ ეკრანებზე მორგებული განლაგება",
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
      className="rounded-md border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#1c1a17]"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-4 sm:flex-row sm:items-end dark:border-stone-800">
        <h2
          id="topics-heading"
          className="text-xl font-bold text-stone-900 dark:text-stone-100"
        >
          თემები ბლოგზე
        </h2>

        <div className="flex flex-wrap gap-4" role="tablist" aria-label="ბლოგის თემები">
          {TOPICS.map((topic) => {
            const isSelected = topic.id === selectedTopicId;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`border-b-2 pb-1 text-sm transition-colors ${
                  isSelected
                    ? "border-orange-700 font-semibold text-stone-900 dark:border-orange-500 dark:text-white"
                    : "border-transparent text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
                }`}
              >
                {topic.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <p className="text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-300">
          {activeTopic.description}
        </p>

        <ul className="space-y-2 border-l-2 border-orange-700/40 pl-4 text-sm text-stone-700 dark:border-orange-500/40 dark:text-stone-300">
          {activeTopic.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="pt-2">
          <Link
            href="/posts"
            className="text-sm font-semibold text-orange-700 hover:underline dark:text-orange-400"
          >
            გადასვლა სტატიებზე →
          </Link>
        </div>
      </div>
    </section>
  );
}
