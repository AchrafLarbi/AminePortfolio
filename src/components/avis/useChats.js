import { useCallback, useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "../../hooks/useMedia";

const READING_TIME = 6000;

// The steps of one chat: what is visible, and how long before the next step.
function timeline(messages) {
  const steps = [{ shown: 0, wait: 600 }];
  messages.forEach(({ from }, i) => {
    if (from === "client") {
      const starts = messages[i - 1]?.from !== "client";
      steps.push({ shown: i, typing: true, wait: starts ? 1300 : 800 });
    }
    steps.push({ shown: i + 1, wait: 450 });
  });
  steps.push({ shown: messages.length, marked: true, wait: READING_TIME });
  return steps;
}

// Plays the chats one after the other while "running".
// "held" lets the open chat finish, but does not move on to the next one.
export function useChats(chats, { running, held }) {
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [step, setStep] = useState(0);
  const [read, setRead] = useState(() => new Set());

  const steps = useMemo(() => timeline(chats[current].messages), [chats, current]);
  const last = steps.length - 1;
  const now = reduced ? last : step;

  const open = useCallback(
    (index) => {
      setCurrent((index + chats.length) % chats.length);
      setStep(0);
    },
    [chats.length],
  );
  const finish = useCallback(() => setStep(last), [last]);

  useEffect(() => {
    if (running) setRead((before) => (before.has(current) ? before : new Set(before).add(current)));
  }, [running, current]);

  useEffect(() => {
    if (!running || reduced) return undefined;
    const ended = now === last;
    if (ended && (held || chats.length < 2)) return undefined;
    const timer = setTimeout(
      () => (ended ? open(current + 1) : setStep(now + 1)),
      steps[now].wait,
    );
    return () => clearTimeout(timer);
  }, [running, reduced, held, now, last, steps, current, open, chats.length]);

  return { current, state: steps[now], read, open, finish, reduced };
}
