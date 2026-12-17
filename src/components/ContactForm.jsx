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
        text: `შეტყობინება წარმატებით გაიგზავნა სერვერზე (ID: #${response.id || 101})!`,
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
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          მოგვწერეთ შეტყობინება
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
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
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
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
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            თემა
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="მაგ: თანამშრომლობა ან უკუკავშირი"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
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
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        {feedback && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm font-medium ${
              feedback.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200"
                : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"
            }`}
          >
            {feedback.text}
          </div>
        )}

        <button
          type="submit"
          disabled={isSending}
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:opacity-60"
        >
          {isSending ? "იგზავნება სერვერზე..." : "შეტყობინების გაგზავნა"}
        </button>
      </form>

      {sentHistory.length > 0 && (
        <section
          aria-labelledby="sent-history-heading"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <h3
            id="sent-history-heading"
            className="text-base font-bold text-slate-900 dark:text-white"
          >
            ამ სესიაში გაგზავნილი შეტყობინებები ({sentHistory.length})
          </h3>
          <ul className="mt-4 space-y-3">
            {sentHistory.map((item) => (
              <li
                key={item.id}
                className="rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-950/60"
              >
                <p className="font-semibold text-slate-900 dark:text-white">
                  {item.subject} — {item.name}
                </p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">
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
