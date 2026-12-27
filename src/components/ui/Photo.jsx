/* eslint-disable react/prop-types */
import { getPhoto } from "../../data/photos";

// One photo of the gallery, found by its DSC number.
// "sizes" tells the browser how wide it is shown, so that phones download the lighter copy.
// "frameHeight" is for a photo cropped in a tall frame: it is then drawn wider than the frame.
export default function Photo({ id, sizes, frameHeight, focus, eager = false, style, ...props }) {
  const photo = getPhoto(id);
  if (!photo) return null;

  const drawnWidth = frameHeight
    ? `max(${sizes}, calc(${frameHeight} * ${(photo.width / photo.height).toFixed(3)}))`
    : sizes;

  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? drawnWidth : undefined}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={focus ? { objectPosition: focus, ...style } : style}
      {...props}
    />
  );
}
