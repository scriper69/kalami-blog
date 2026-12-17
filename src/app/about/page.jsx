import Link from "next/link";
import AuthorHighlights from "@/components/AuthorHighlights";

export const metadata = {
  title: "ჩვენ შესახებ",
  description: "გაიგეთ მეტი კალამი.ბლოგის მიზნების, ტექნოლოგიებისა და არქიტექტურის შესახებ.",
};

const TECH_STACK = [
  {
    name: "Next.js და React",
    role: "სწრაფი ნავიგაცია, დინამიური გვერდები და გამართული მომხმარებლის გამოცდილება.",
  },
  {
    name: "ინტერაქტიული ძიება",
    role: "სტატიების მარტივი გაფილტვრა კატეგორიებისა და საკვანძო სიტყვების მიხედვით.",
  },
  {
    name: "ადაპტური დიზაინი",
    role: "მორგებული ინტერფეისი როგორც დესკტოპისთვის, ისე ტელეფონისა და პლანშეტისთვის.",
  },
  {
    name: "სტატიების მართვა",
    role: "ახალი ჩანაწერების დამატება, რედაქტირება, წაშლა და კომენტარების სისტემა.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
      <section className="space-y-4">
        <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
          ჩვენ შესახებ
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          პერსონალური ბლოგი ტექნოლოგიებსა და იდეებზე
        </h1>
        <p className="max-w-3xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
          „კალამი.ბლოგი“ შეიქმნა იმისთვის, რომ გააერთიანოს საინტერესო სტატიები ვებ-დეველოპმენტზე, დიზაინსა და თანამედროვე ციფრულ კულტურაზე ერთ მარტივ და მოსახერხებელ პლატფორმაზე.
        </p>
      </section>

      <section aria-labelledby="stack-heading" className="space-y-5">
        <h2
          id="stack-heading"
          className="text-2xl font-bold text-slate-900 dark:text-white"
        >
          რით გამოირჩევა პლატფორმა
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {TECH_STACK.map((tech) => (
            <article
              key={tech.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {tech.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {tech.role}
              </p>
            </article>
          ))}
        </div>
      </section>

      <AuthorHighlights />

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-blue-600 p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-xl font-bold">გაქვთ იდეა ან კითხვა?</h2>
          <p className="mt-1 text-sm text-blue-100">
            დაგვიკავშირდით კონტაქტის გვერდიდან ან გაეცანით სტატიების სრულ სიას.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/posts"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            სტატიები
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-white/30 bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          >
            კონტაქტი
          </Link>
        </div>
      </section>
    </div>
  );
}
