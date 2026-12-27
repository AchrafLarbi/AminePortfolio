/* eslint-disable react/prop-types */
import Avatar from "./Avatar";
import { longDate } from "./dates";

// Line breaks: never just before ! ? : ; and never inside a row of emojis.
const keep = (text) =>
  text
    .replace(/ ([!?:;])/g, "\u00a0$1")
    .replace(/\p{Extended_Pictographic}(?=\p{Extended_Pictographic})/gu, "$&\u2060");

function Text({ text, highlight, marked }) {
  const at = text.indexOf(highlight);
  if (at < 0) return keep(text);
  return (
    <>
      {keep(text.slice(0, at))}
      <mark className="chat-mark" data-on={marked}>
        {keep(highlight)}
      </mark>
      {keep(text.slice(at + highlight.length))}
    </>
  );
}

function Ticks() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="#53bdeb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m1 5.6 2.8 2.9L10 1.5M6.6 8.1l.4.4 6.4-7" />
    </svg>
  );
}

function Stars({ rating }) {
  return (
    <span role="img" aria-label={`Note : ${rating} sur 5`} className="text-[15px] tracking-[0.08em] text-[#e8c98f]">
      {"★".repeat(rating)}
      <span className="opacity-30">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

// One chat. Every message is always in the page (screen readers can read them all);
// "shown" only decides how many are visible so far.
export default function Conversation({ client, tone, current, shown, typing, marked }) {
  const { name, event, date, rating, approved, messages, highlight } = client;
  const subtitle = event || (date && longDate(date));

  return (
    <article className="chat" data-current={current}>
      <header className="flex h-[68px] items-center gap-3 bg-[#202c33] px-4 tab:px-5">
        <Avatar client={client} tone={tone} className="h-10 w-10 text-[14px]" />
        <div className="min-w-0 flex-1 leading-[1.3]">
          <h3 className="truncate text-[16px] font-medium">{name}</h3>
          <p className="truncate text-[13px] text-[#a9b6bd]">
            {typing ? (
              <span className="text-[#4fd18b]" aria-hidden="true">
                écrit…
              </span>
            ) : (
              subtitle
            )}
          </p>
        </div>
        {rating && <Stars rating={rating} />}
        {!approved && (
          <span className="shrink-0 rounded-full border border-[#e8c98f]/50 px-[10px] py-[3px] text-[11px] text-[#e8c98f]">
            En attente d’accord
          </span>
        )}
      </header>

      <ol className="flex flex-1 flex-col justify-end px-[5%] pb-7 pt-5">
        {messages.map(({ from, text, time, day }, i) => {
          const on = i < shown;
          const mine = from === "me";
          const first = i === 0 || day || messages[i - 1].from !== from;
          return (
            <li key={text} className={`relative flex flex-col ${first ? "mt-3" : "mt-[3px]"}`}>
              {day && (
                <time dateTime={day} className="chat-day" data-on={on || (typing && i === shown)}>
                  {longDate(day)}
                </time>
              )}
              <div className={`chat-bubble ${mine ? "is-mine" : ""} ${first ? "has-tail" : ""}`} data-on={on}>
                <span className="sr-only">{mine ? "Amine : " : `${name} : `}</span>
                <Text text={text} highlight={highlight} marked={marked} />
                {(time || mine) && (
                  <span className="chat-time">
                    {time}
                    {mine && <Ticks />}
                  </span>
                )}
              </div>
              {typing && i === shown && (
                <span className="chat-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </article>
  );
}
