"use client";

import { useState } from "react";
import { sendContactMessage } from "@/lib/postsApi";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [sentHistory, setSentHistory] = useState([]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (name.trim().length < 2 || !email.includes("@") || message.trim().length < 5) {
      setFeedback({
        type: "error",
        text: "გთხოვთ შეავსოთ ყველა სავალდებულო ველი სწორი ფორმატით.",
      });
      return;
    }

    setIsSending(true);
    setFeedback(null);

    try {
      const response = await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || "ზოგადი შეტყობინება",
        message: message.trim(),
      });

      setSentHistory((prev) => [
        {
          id: response.id || Date.now(),
          name: name.trim(),
          subject: subject.trim() || "ზოგადი შეტყობინება",
          message: message.trim(),
        },
        ...prev,
      ]);

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setFeedback({
        type: "success",
        text: "თქვენი შეტყობინება წარმატებით გაიგზავნა!",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "გაგზავნისას დაფიქსირდა შეცდომა.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-md border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#1c1a17]"
      >
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          მოგვწერეთ შეტყობინება
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-stone-700 dark:text-stone-300"
            >
              თქვენი სახელი *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="მაგ: გიორგი"
              className="mt-1 w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-stone-700 dark:text-stone-300"
            >
              ელ-ფოსტა *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1 w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-stone-700 dark:text-stone-300"
          >
            თემა
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="მაგ: თანამშრომლობა ან უკუკავშირი"
            className="mt-1 w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-stone-700 dark:text-stone-300"
          >
            შეტყობინება *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="დაწერეთ თქვენი შეტყობინება..."
            className="mt-1 w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
          />
        </div>

        {feedback && (
          <div
            role="status"
            className={`rounded-md border px-3.5 py-2.5 text-sm font-medium ${
              feedback.type === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200"
                : "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"
            }`}
          >
            {feedback.text}
          </div>
        )}

        <button
          type="submit"
          disabled={isSending}
          className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-500 dark:hover:text-white"
        >
          {isSending ? "იგზავნება..." : "შეტყობინების გაგზავნა"}
        </button>
      </form>

      {sentHistory.length > 0 && (
        <section
          aria-labelledby="sent-history-heading"
          className="rounded-md border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#1c1a17]"
        >
          <h3
            id="sent-history-heading"
            className="text-base font-bold text-stone-900 dark:text-stone-100"
          >
            გაგზავნილი შეტყობინებები ({sentHistory.length})
          </h3>
          <ul className="mt-4 divide-y divide-stone-200 dark:divide-stone-800">
            {sentHistory.map((item) => (
              <li key={item.id} className="py-3 text-sm first:pt-0 last:pb-0">
                <p className="font-semibold text-stone-900 dark:text-stone-100">
                  {item.subject} — {item.name}
                </p>
                <p className="mt-1 text-stone-600 dark:text-stone-400">
                  {item.message}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
