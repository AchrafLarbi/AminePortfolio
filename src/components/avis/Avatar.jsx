/* eslint-disable react/prop-types */
const TONES = ["#7a6a58", "#5f6f65", "#7b5f63", "#5b6577", "#6f6780"];

// The client's photo if they agreed to it, otherwise their initials.
export default function Avatar({ client, tone, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full font-label tracking-[0.04em] text-white ${className}`}
      style={{ backgroundColor: TONES[tone % TONES.length] }}
    >
      {client.photo ? (
        <img src={client.photo} alt="" loading="lazy" className="h-full w-full object-cover" />
      ) : (
        client.initials
      )}
    </span>
  );
}
