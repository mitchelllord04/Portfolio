import { useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

function ProjectGallery({ images }) {
  // images: [{ src, alt, caption }]
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const slides = useMemo(
    () =>
      images.map((img) => ({
        src: img.src,
        alt: img.alt,
        title: img.caption,
      })),
    [images],
  );

  return (
    <>
      <div className="row g-3 mt-4">
        {images.map((img, i) => (
          <div key={img.src} className="col-12 col-sm-6 col-lg-3">
            <button
              type="button"
              className="gallery-tile"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
            >
              <img src={img.src} alt={img.alt} />
            </button>
          </div>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
        plugins={[Captions, Zoom]}
        carousel={{ finite: false }}
        animation={{ swipe: 300, zoom: 300 }}
        on={{ view: ({ index: i }) => setIndex(i) }}
      />
    </>
  );
}

export default ProjectGallery;
