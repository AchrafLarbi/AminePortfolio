/* eslint-disable react/prop-types */
import { drawnSizes } from "../../data/hero";
import { getPhoto } from "../../data/photos";

// One photo of the gallery, found by its DSC number.
// "sizes" tells the browser how wide it is shown, so that phones download the lighter copy.
// "eager" is for the photos of the first screen. The others wait until the visitor gets closer.
export default function Photo({ id, sizes, frameHeight, focus, eager = false, style, ...props }) {
  const photo = getPhoto(id);
  if (!photo) return null;

  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? drawnSizes(sizes, photo, frameHeight) : undefined}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={eager ? "eager" : "lazy"}
      {...(eager && { fetchpriority: "high" })}
      decoding={eager ? "sync" : "async"}
      style={{
        background: photo.preview && `${photo.preview} ${focus ?? "50% 50%"} / cover no-repeat`,
        objectPosition: focus,
        ...style,
      }}
      {...props}
    />
  );
}
