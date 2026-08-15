import SectionHeading from "../components/SectionHeading";
import { gallery } from "../data/portfolioData";
import { getCloudinaryImageUrl } from "../utils/cloudinary";

export default function GallerySection() {
  return (
    <section id="gallery" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="Moments, milestones, hackathons, and team collaborations."
          description="A visual memory wall documenting real-world build sessions, campus milestones, and teamwork."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => {
            const imageUrl = getCloudinaryImageUrl(item.publicId, {
              width: 800,
              height: 600,
              crop: "fill"
            });

            return (
              <div
                key={item.title}
                className="group overflow-hidden rounded-[24px] border border-white/10 bg-base-900/60 p-3 transition hover:border-accent-cyan/40 hover:bg-base-900/90 shadow-soft"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-white/10 bg-base-950">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-white/45">
                      {item.title}
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-white/65 leading-relaxed">{item.caption}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
