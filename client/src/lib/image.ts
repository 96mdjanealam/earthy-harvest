/**
 * Applies Cloudinary auto-format, auto-quality, and max-width transformations
 * when the URL is hosted on res.cloudinary.com.
 */
export function getOptimizedImageUrl(url: string | undefined, width = 800): string {
  if (!url) return "";
  if (!url.includes("res.cloudinary.com") || url.includes("/upload/f_auto")) {
    return url;
  }
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width},c_limit/`);
}
