import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Galerie from "../components/Galerie";
import Viewer from "../components/Viewer";
import Opening from "../components/portfolio/Opening";
import Rail from "../components/portfolio/Rail";
import { Arrow } from "../components/ui/Arrow";
import Photo from "../components/ui/Photo";
import { contactLink, driveUrl, galleryUpdating } from "../data/site";
import { seo } from "../data/seo";

const CLOSING_LINK =
  "inline-flex items-center gap-2 whitespace-nowrap border-b border-[#988f83] pb-[3px] font-label text-[13px] leading-[1.45] hover:opacity-60 tab:pb-[6px] tab:text-[clamp(15px,1.18vw,20px)] [&_svg]:w-[0.6em]";

export default function PortfolioPage() {
  const [openId, setOpenId] = useState(null);
  const close = useCallback(() => setOpenId(null), []);

  useEffect(() => {
    document.title = seo.portfolio.title;
  }, []);

  return (
    <>
      <Opening />
      <Rail onOpen={setOpenId} />
      <Galerie onOpen={setOpenId} />

      <section
        aria-labelledby="autres-photos"
        className="bg-ivory px-[5vw] py-9 text-center tab:py-[58px]"
      >
        <h2 id="autres-photos" className="label tracking-[0.15em] text-[#302f2b]">
          D’autres photographies
        </h2>
        {galleryUpdating ? (
          <p className="mt-4 text-[15px] text-body">
            La galerie est en cours de mise à jour. Merci de revenir plus tard.
          </p>
        ) : (
          <a
            href={driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border-b border-current pb-px font-label text-[clamp(13px,0.94vw,16px)] leading-[1.4] text-[#302f2b] hover:opacity-60"
          >
            Voir plus de photos sur Google Drive
          </a>
        )}
      </section>

      <section
        aria-labelledby="votre-journee"
        className="flex items-center justify-center gap-[4vw] bg-mist px-[4vw] py-[30px] tab:gap-[min(6vw,108px)] tab:py-[clamp(29px,3vw,57px)]"
      >
        <Photo
          id="02764"
          alt=""
          focus="50% 25%"
          sizes="(min-width: 681px) 16vw, 34vw"
          className="aspect-[.74] w-[34vw] object-cover tab:aspect-[.8] tab:w-[clamp(164px,16vw,285px)]"
        />
        <div className="text-center">
          <p className="label !text-[clamp(10px,0.82vw,15px)] !tracking-[0.18em] text-taupe">
            Votre mariage
          </p>
          <h2
            id="votre-journee"
            className="folio-heading mb-4 mt-3 text-[clamp(24px,7vw,36px)] tab:mb-[calc(1.4vw+4px)] tab:mt-[1vw] tab:text-[clamp(34px,3.55vw,65px)]"
          >
            Parlons de
            <em className="block">votre journée</em>
          </h2>
          <p className="flex flex-wrap justify-center gap-x-[6px] gap-y-3 tab:gap-x-5">
            <Link to="/#offres-mariage" className={CLOSING_LINK}>
              Les tarifs
              <Arrow />
            </Link>
            <Link to={contactLink.to} className={CLOSING_LINK}>
              Écrivez-moi
              <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <Viewer id={openId} onChange={setOpenId} onClose={close} />
    </>
  );
}
