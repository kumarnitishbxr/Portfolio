import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../data/portfolioData";
import { getCloudinaryImageUrl } from "../utils/cloudinary";

const tableSlots = [
  { x: -220, y: 12, rotate: 0, scale: 0.9, z: 2, opacity: 0.62 },
  { x: 0, y: -4, rotate: 0, scale: 1.16, z: 3, opacity: 1 },
  { x: 220, y: 12, rotate: 0, scale: 0.9, z: 2, opacity: 0.62 }
];

function buildCertificateImage(item) {
  return getCloudinaryImageUrl(item.publicId, {
    width: 1400,
    height: 1000,
    crop: "fit"
  });
}

export default function CertificationsSection() {
  const certificateItems = useMemo(() => certifications.slice(0, 18), []);
  const [startIndex, setStartIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const showPrevious = () => {
    setStartIndex((current) => (current - 1 + certificateItems.length) % certificateItems.length);
  };

  const showNext = () => {
    setStartIndex((current) => (current + 1) % certificateItems.length);
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStartIndex((current) => (current + 1) % certificateItems.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, [certificateItems.length]);

  const visibleCertificates = tableSlots.map((slot, slotIndex) => {
    const itemIndex = (startIndex + slotIndex) % certificateItems.length;
    return {
      slot,
      itemIndex,
      item: certificateItems[itemIndex]
    };
  });

  const selectedCertificate =
    selectedIndex === null ? null : certificateItems[selectedIndex];
  const selectedImageUrl = selectedCertificate ? buildCertificateImage(selectedCertificate) : null;
  const hasSelection = selectedCertificate && selectedImageUrl;

  return (
    <section id="certifications" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Certificates laid out like premium documents."
          // description="They move forward one-by-one with depth and overlap, and each one opens into a clean full-view frame when selected."
        />

        <div className="relative h-[500px]">
              <button
                type="button"
                onClick={showPrevious}
                className="absolute left-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-base-950/75 text-white/72 backdrop-blur-xl transition hover:border-white/20 hover:text-white sm:left-4"
                aria-label="Show previous certificate"
              >
                <FiChevronLeft className="text-xl" />
              </button>

              <button
                type="button"
                onClick={showNext}
                className="absolute right-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-base-950/75 text-white/72 backdrop-blur-xl transition hover:border-white/20 hover:text-white sm:right-4"
                aria-label="Show next certificate"
              >
                <FiChevronRight className="text-xl" />
              </button>

              {visibleCertificates.map(({ slot, itemIndex, item }) => {
                const imageUrl = buildCertificateImage(item);
                const isCenter = slot.z === 6;

                return (
                  <motion.button
                    key={`${item.title}-${itemIndex}`}
                    type="button"
                    onClick={() => setSelectedIndex(itemIndex)}
                    initial={false}
                    animate={{
                      x: slot.x,
                      y: slot.y,
                      rotate: slot.rotate,
                      scale: slot.scale,
                      opacity: slot.opacity
                    }}
                    whileHover={{ scale: slot.scale + 0.03, y: slot.y - 6 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute left-1/2 top-10 w-[280px] -translate-x-1/2 origin-bottom-center overflow-hidden rounded-[28px] border bg-[linear-gradient(180deg,rgba(14,17,34,0.96),rgba(7,9,20,0.98))] text-left shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:w-[360px] ${
                      isCenter ? "border-accent-cyan/50 shadow-glow" : "border-white/10"
                    }`}
                    style={{ zIndex: slot.z }}
                  >
                    <div className="rounded-t-[28px] border-b border-white/10 bg-gradient-to-br from-accent-blue/18 via-white/5 to-accent-cyan/10 p-4">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={item.title}
                          loading="lazy"
                          className="h-44 w-full rounded-[20px] border border-white/10 bg-base-950 object-cover sm:h-56"
                        />
                      ) : (
                        <div className="flex h-44 w-full items-center justify-center rounded-[20px] border border-dashed border-white/20 bg-base-950 px-4 text-center text-xs text-white/45 sm:h-56">
                          Add Cloudinary certificate image
                        </div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
        </div>

        <AnimatePresence>
          {selectedCertificate ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(4,5,13,0.82)] px-4 py-8 backdrop-blur-lg"
              onClick={() => setSelectedIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="glass-panel relative w-full max-w-6xl rounded-[36px] p-4 shadow-glow sm:p-6"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-base-950/70 text-white/70 transition hover:text-white"
                >
                  <FiX />
                </button>

                <div className="rounded-[30px] border border-white/10 bg-gradient-to-br from-accent-blue/16 via-white/5 to-accent-cyan/10 p-3 sm:p-4">
                  {hasSelection ? (
                    <img
                      src={selectedImageUrl}
                      alt={selectedCertificate.title}
                      className="max-h-[76vh] w-full rounded-[22px] border border-white/10 bg-base-950 object-contain"
                    />
                  ) : (
                    <div className="flex h-[60vh] items-center justify-center rounded-[22px] border border-dashed border-white/20 bg-base-950 px-6 text-center text-sm text-white/45">
                      Add Cloudinary image for `{selectedCertificate.title}`
                    </div>
                  )}
                </div>

              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
