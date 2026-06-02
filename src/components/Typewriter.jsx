import { useEffect, useState } from "react";

// Render each character — letters matching `highlightChar` get the `highlightClass`.
export default function Typewriter({
  text = "",
  speed = 110,
  startDelay = 300,
  className = "",
  highlightChar = null,
  highlightClass = "",
}) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let timer;
    const start = setTimeout(() => {
      const tick = () => {
        i += 1;
        setCount(i);
        if (i < text.length) {
          const jitter = speed + (Math.random() * 50 - 25);
          timer = setTimeout(tick, jitter);
        } else {
          setDone(true);
        }
      };
      tick();
    }, startDelay);

    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  }, [text, speed, startDelay]);

  return (
    <span className={className}>
      <span aria-hidden>
        {text.slice(0, count).split("").map((ch, idx) => {
          const isHi =
            highlightChar &&
            ch.toLowerCase() === String(highlightChar).toLowerCase();
          return (
            <span key={idx} className={isHi ? highlightClass : undefined}>
              {ch}
            </span>
          );
        })}
      </span>
      <span className={`caret ${done ? "is-done" : ""}`} aria-hidden />
      <span className="sr-only">{text}</span>
    </span>
  );
}
