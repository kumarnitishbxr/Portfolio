const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

export function getCloudinaryImageUrl(publicId, options = {}) {
  if (!publicId) {
    return null;
  }

  if (publicId.startsWith("http://") || publicId.startsWith("https://")) {
    return publicId;
  }

  if (!cloudName) {
    return null;
  }

  const {
    width = 1200,
    height = 1400,
    crop = "fill",
    quality = "auto",
    format = "auto",
    gravity = "auto"
  } = options;

  const transforms = [
    `f_${format}`,
    `q_${quality}`,
    `c_${crop}`,
    `g_${gravity}`,
    `w_${width}`,
    `h_${height}`
  ].join(",");

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${publicId}`;
}
