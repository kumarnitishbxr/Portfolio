import SectionHeading from "../components/SectionHeading";
import { gallery } from "../data/portfolioData";
import { getCloudinaryImageUrl } from "../utils/cloudinary";

const accentVariants = [
  "from-accent-blue/20 to-accent-cyan/10",
  "from-accent-purple/20 to-accent-blue/10",
  "from-accent-pink/20 to-accent-blue/10"
];

export default function GallerySection() {
  return (
    <section id="gallery" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Memory Wall"
          title="A documentary-style gallery of milestones, environments, and moments that shaped the journey."
          description="Designed as a visual emotional layer, not a random grid of images."
        />
        <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
          {gallery.map((item, index) => {
            const isCompact = index % 2 === 0;
            const imageHeightClass = isCompact ? "h-72" : "h-96";
            const accentClass = accentVariants[index % accentVariants.length];
            const imageUrl = getCloudinaryImageUrl(item.publicId, {
              height: isCompact ? 720 : 960
            });

            return (
              <div key={item.title} className={`mb-6 break-inside-avoid rounded-[28px] border border-white/10 bg-white/5 p-4 ${isCompact ? "animate-float" : ""}`}>
                <div className={`rounded-[24px] border border-white/10 bg-gradient-to-br ${accentClass} p-6`}>
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full rounded-[20px] border border-white/10 object-cover ${imageHeightClass}`}
                    />
                  ) : (
                    <div className={`flex w-full items-center justify-center rounded-[20px] border border-dashed border-white/20 bg-base-900/80 text-center text-sm text-white/45 ${imageHeightClass}`}>
                      Add `VITE_CLOUDINARY_CLOUD_NAME` and a valid `publicId`
                    </div>
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/55">{item.caption}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
