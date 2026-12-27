import { useEffect, useRef, useState } from "react";
import { avis } from "../data/avis";
import { useInView } from "../hooks/useInView";
import Avatar from "./avis/Avatar";
import Conversation from "./avis/Conversation";
import { shortDate } from "./avis/dates";
import { useChats } from "./avis/useChats";

const SWIPE = 45; // px

// "Ils m'ont écrit": the client reviews of src/data/avis.js, shown as chats.
export default function Avis() {
  const [windowRef, inView] = useInView({ threshold: 0.3 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const { current, state, read, open, finish, reduced } = useChats(avis, {
    running: inView,
    held: paused || hovered || focused,
  });

  const choose = (index) => {
    setPaused(true);
    open(index);
  };
  const togglePause = () => {
    if (!paused) finish();
    setPaused(!paused);
  };

  // Phones: a horizontal swipe on the chat opens the next or previous one.
  const touch = useRef(null);
  const onTouchStart = ({ touches }) => {
    touch.current = touches.length === 1 ? touches[0] : null;
  };
  const onTouchEnd = ({ changedTouches }) => {
    if (!touch.current) return;
    const x = changedTouches[0].clientX - touch.current.clientX;
    const y = changedTouches[0].clientY - touch.current.clientY;
    if (Math.abs(x) > SWIPE && Math.abs(x) > 1.5 * Math.abs(y)) choose(current + (x < 0 ? 1 : -1));
  };

  // Keeps the open client visible in the row of avatars, without moving the page.
  const list = useRef(null);
  useEffect(() => {
    const item = list.current.children[current];
    list.current.scrollTo({
      left: item.offsetLeft - (list.current.clientWidth - item.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [current]);

  return (
    <section
      id="avis"
      aria-labelledby="avis-titre"
      className="overflow-hidden bg-night pb-9 pt-12 text-white tab:pb-[clamp(44px,4vw,72px)] tab:pt-[clamp(56px,5.4vw,96px)]"
    >
      <div className="mb-8 text-center tab:mb-[clamp(32px,3.2vw,54px)]">
        <p className="label mb-3">Avis clients</p>
        <h2 id="avis-titre" className="title title-xl text-white">
          Ils m’ont <em>écrit</em>
        </h2>
      </div>

      <div
        ref={windowRef}
        className="chat-window"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <div className="flex min-w-0 flex-col bg-[#111b21] tab:border-r tab:border-white/10">
          <p className="hidden h-[68px] shrink-0 items-center px-5 text-[20px] font-medium tab:flex">
            Discussions
          </p>
          <ul ref={list} className="chat-list">
            {avis.map((client, i) => {
              const last = client.messages[client.messages.length - 1];
              const unread = !read.has(i);
              return (
                <li key={client.name} className="max-tab:shrink-0">
                  <button
                    type="button"
                    className="chat-item"
                    aria-current={i === current}
                    onClick={() => choose(i)}
                  >
                    <span className="chat-ring" data-unread={unread}>
                      <Avatar client={client} tone={i} className="h-[50px] w-[50px] text-[16px]" />
                    </span>
                    <span className="min-w-0 max-tab:w-[68px] tab:flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[11px] max-tab:w-full tab:text-[16px]">
                          {client.name}
                        </span>
                        {client.date && (
                          <span className="hidden shrink-0 text-[12px] text-[#a9b6bd] desk:block">
                            {shortDate(client.date)}
                          </span>
                        )}
                      </span>
                      <span className="hidden items-center gap-2 tab:flex">
                        <span className="flex-1 truncate text-[14px] text-[#a9b6bd]">
                          {last.from === "me" && "Vous : "}
                          {last.text}
                        </span>
                        {unread && <span className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#25d366]" />}
                      </span>
                      {unread && <span className="sr-only">, non lu</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* All the chats share one grid cell, so the window keeps the same height. */}
        <div className="chat-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {avis.map((client, i) => {
            const active = i === current;
            return (
              <Conversation
                key={client.name}
                client={client}
                tone={i}
                current={active}
                shown={active ? state.shown : client.messages.length}
                typing={active && Boolean(state.typing)}
                marked={active && Boolean(state.marked)}
              />
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-5 flex w-[88vw] max-w-[1100px] items-center gap-4 tab:mt-9 tab:w-[92vw]">
        {/* The same words are already read in the chat above. */}
        <div className="hidden flex-1 tab:grid" aria-hidden="true">
          {avis.map(({ name, highlight }, i) => (
            <figure key={name} className="chat-quote" data-on={i === current && Boolean(state.marked)}>
              <blockquote>«&nbsp;{highlight}&nbsp;»</blockquote>
              <figcaption className="label mt-3 text-[11px] text-white/75">{name}</figcaption>
            </figure>
          ))}
        </div>
        {!reduced && avis.length > 1 && (
          <button
            type="button"
            className="arrow-btn rounded-full border border-white/40 max-tab:mx-auto"
            onClick={togglePause}
            aria-label={paused ? "Relancer le défilement des avis" : "Mettre les avis en pause"}
          >
            <svg width="10" height="12" viewBox="0 0 10 12" stroke="currentColor" fill="none" aria-hidden="true">
              <path d={paused ? "M1.5 1v10l7.5-5z" : "M2 .5v11M8 .5v11"} strokeWidth="1.2" />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
