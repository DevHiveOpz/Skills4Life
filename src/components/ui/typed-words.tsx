"use client";

import { useEffect, useState } from "react";

// How long a finished word stays, then the time per letter
const HOLD = 2000;
const TYPE = 90;
const DELETE = 45;

// Writes one word after the other, like on a keyboard. Starts with the first
// word complete, so nothing is missing before the code has loaded. Decorative:
// screen readers get all words from the text next to it.
export function TypedWords({
  prefix,
  words,
}: {
  /** Stays in place in front of the words */
  prefix: string;
  words: string[];
}) {
  const [state, setState] = useState({
    word: 0,
    length: words[0].length,
    deleting: false,
  });

  useEffect(() => {
    const full = words[state.word].length;
    const waiting = !state.deleting && state.length === full;
    const timer = window.setTimeout(
      () =>
        setState(({ word, length, deleting }) => {
          if (!deleting && length === words[word].length)
            return { word, length: length - 1, deleting: true };
          if (deleting && length > 0)
            return { word, length: length - 1, deleting: true };
          if (deleting)
            return {
              word: (word + 1) % words.length,
              length: 1,
              deleting: false,
            };
          return { word, length: length + 1, deleting: false };
        }),
      waiting ? HOLD : state.deleting ? DELETE : TYPE,
    );
    return () => window.clearTimeout(timer);
  }, [state, words]);

  return (
    <span
      aria-hidden="true"
      data-typed-words
      className="block whitespace-nowrap"
    >
      {prefix} {words[state.word].slice(0, state.length)}
      <span className="ml-space-1 inline-block h-[0.8em] w-0.5 translate-y-[0.06em] bg-on-primary" />
    </span>
  );
}
