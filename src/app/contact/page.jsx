import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "კონტაქტი",
  description: "დაგვიკავშირდით კალამი.ბლოგის გუნდს და გაგზავნეთ შეტყობინება.",
};

const CONTACT_CHANNELS = [
  {
    title: "ელ-ფოსტა",
    value: "hello@kalami.blog",
    description: "სტატიებისა და შემოთავაზებებისთვის",
  },
  {
    title: "მდებარეობა",
    value: "თბილისი, საქართველო",
    description: "დისტანციური თანამშრომლობა ყოველთვის ღიაა",
  },
  {
    title: "სამუშაო საათები",
    value: "ორშ–პარ, 10:00 – 19:00",
    description: "გიპასუხებთ უმოკლეს დროში",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
      <section className="space-y-3">
        <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
          კონტაქტი
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          დაგვიკავშირდით
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
          გაქვთ იდეა ახალი სტატიისთვის ან გსურთ უკუკავშირის გაზიარება? შეავსეთ ფორმა და მონაცემები გაიგზავნება REST API-ზე (`POST`).
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-3">
        <aside className="space-y-4">
          {CONTACT_CHANNELS.map((channel) => (
            <article
              key={channel.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                {channel.title}
              </h2>
              <p className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                {channel.value}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {channel.description}
              </p>
            </article>
          ))}
        </aside>

        <div className="lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
