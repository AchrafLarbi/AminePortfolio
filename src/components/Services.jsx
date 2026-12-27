const SERVICES = [
  {
    title: "Mariages",
    text: "Des préparatifs à la soirée, votre journée racontée avec émotion.",
  },
  {
    title: "Événements & soirées",
    text: "Anniversaires, réceptions, soirées privées ou professionnelles.",
  },
  {
    title: "Portraits & séances photo",
    text: "Seul, en couple ou en famille, en extérieur à Paris.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="services-titre"
      className="mx-auto pb-[13vw] pt-[43px] tab:w-col tab:pb-20 tab:pt-[max(54px,3.1vw)]"
    >
      <div className="mx-[7vw] tab:mx-0 tab:grid tab:items-baseline tab:grid-cols-[1fr_1.1fr] tab:gap-[7%] desk:mx-[4%] desk:grid-cols-2 desk:gap-[10%]">
        <h2 id="services-titre" className="title title-xl">
          <em>Les services</em>
        </h2>
        <p className="text max-tab:hidden tab:!max-w-none">Des moments vrais, en toute discrétion.</p>
      </div>

      <div className="mx-[7vw] mt-[35px] border-t border-line tab:mx-0 tab:mt-9 desk:mx-[4%] desk:mt-[42px]">
        {SERVICES.map(({ title, text }, i) => (
          <details key={title} className="fold">
            <summary>
              0{i + 1} — {title}
            </summary>
            <p className="text my-[1.3em] !max-w-none">{text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
