"use client";

import { useEffect, useState } from "react";

// Words ek ek karke type aur delete hote hain.
// Reduced motion on ho to sirf pehla word static dikhta hai.
export default function TypingText({ words }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }

    const word = words[index % words.length];
    const delay = deleting ? 40 : text === word ? 1400 : 80;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span>
      {text}
      <span className="cursor ml-0.5 inline-block w-[2px] bg-accent align-middle" style={{ height: "1em" }} />
    </span>
  );
}
