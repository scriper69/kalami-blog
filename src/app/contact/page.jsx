import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "კონტაქტი",
  description: "დაგვიკავშირდით კალამის გუნდს და გაგზავნეთ შეტყობინება.",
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
    description: "დისტანციური თანამშრომლობა ღიაა",
  },
  {
    title: "სამუშაო საათები",
    value: "ორშ–პარ, 10:00 – 19:00",
    description: "გიპასუხებთ უმოკლეს დროში",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-12">
      <section className="border-b border-stone-300 pb-6 dark:border-stone-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-100">
          კონტაქტი
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base dark:text-stone-400">
          გაქვთ იდეა ახალი სტატიისთვის ან გსურთ უკუკავშირის გაზიარება? შეავსეთ ფორმა და უმოკლეს დროში გიპასუხებთ.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-3">
        <aside className="space-y-4">
          {CONTACT_CHANNELS.map((channel) => (
            <article
              key={channel.title}
              className="rounded-md border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#1c1a17]"
            >
              <h2 className="text-xs font-semibold text-orange-700 dark:text-orange-400">
                {channel.title}
              </h2>
              <p className="mt-1 text-base font-bold text-stone-900 dark:text-stone-100">
                {channel.value}
              </p>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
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
