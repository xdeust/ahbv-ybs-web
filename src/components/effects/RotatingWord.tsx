"use client";

import { useEffect, useState } from "react";

const WORDS = [
  "Yazılım Geliştirme",
  "Veri Analitiği",
  "İş Zekası & Analiz",
  "Zirveler & Kariyer",
  "Teknoloji Liderliği",
];

export default function RotatingWord() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(WORDS[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = WORDS[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % WORDS.length);
      }, 250);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1)
          );
        },
        deleting ? 38 : 68
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex]);

  return (
    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-red-50 border border-red-200 text-red-700 font-semibold text-sm sm:text-base">
      <span>{text}</span>
      <span className="ml-0.5 w-0.5 h-4 bg-red-700 animate-pulse" />
    </span>
  );
}
