import Link from "next/link";
import AuthorHighlights from "@/components/AuthorHighlights";

export const metadata = {
  title: "ჩვენ შესახებ",
  description: "გაიგეთ მეტი კალამის იდეისა და მიმართულებების შესახებ.",
};

const HIGHLIGHTS = [
  {
    name: "Next.js და React",
    role: "სწრაფი ნავიგაცია, დინამიური გვერდები და გამართული მომხმარებლის გამოცდილება.",
  },
  {
    name: "ინტერაქტიული ძიება",
    role: "სტატიების მარტივი გაფილტვრა კატეგორიებისა და საკვანძო სიტყვების მიხედვით.",
  },
  {
    name: "ადაპტური განლაგება",
    role: "სუფთა კითხვის გამოცდილება როგორც დესკტოპისთვის, ისე ტელეფონისა და პლანშეტისთვის.",
  },
  {
    name: "სტატიების მართვა",
    role: "ახალი ჩანაწერების დამატება, რედაქტირება, წაშლა და კომენტარების დატოვება.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6 sm:py-12">
      <section className="border-b border-stone-300 pb-8 dark:border-stone-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-100">
          ჩვენ შესახებ
        </h1>
        <p className="mt-3 max-w-3xl text-base text-stone-600 dark:text-stone-400">
          „კალამი“ შეიქმნა იმისთვის, რომ გააერთიანოს საინტერესო სტატიები ვებ-დეველოპმენტზე, დიზაინსა და თანამედროვე ციფრულ კულტურაზე ერთ მარტივ, წასაკითხად კომფორტულ სივრცეში.
        </p>
      </section>

      <section aria-labelledby="stack-heading" className="space-y-5">
        <h2
          id="stack-heading"
          className="text-xl font-bold text-stone-900 sm:text-2xl dark:text-stone-100"
        >
          რას ნახავთ პლატფორმაზე
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.name}
              className="rounded-md border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#1c1a17]"
            >
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                {item.name}
              </h3>
              <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                {item.role}
              </p>
            </article>
          ))}
        </div>
      </section>

      <AuthorHighlights />

      <section className="flex flex-col items-start justify-between gap-4 rounded-md border border-stone-300 bg-[#f0ede6] p-6 sm:flex-row sm:items-center dark:border-stone-800 dark:bg-[#191714]">
        <div>
          <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            გაქვთ იდეა ან კითხვა?
          </h2>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            მოგვწერეთ კონტაქტის გვერდიდან ან გადახედეთ სტატიების არქივს.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/posts"
            className="rounded-md bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-500 dark:hover:text-white"
          >
            სტატიები
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            კონტაქტი
          </Link>
        </div>
      </section>
    </div>
  );
}
