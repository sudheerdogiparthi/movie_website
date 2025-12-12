// extracts a YouTube video id from common URL formats and returns an embed URL
export function toEmbedURL(url, { autoplay = false, mute = false } = {}) {
  if (!url) return "";

  // handle common YouTube formats:
  // - https://www.youtube.com/watch?v=VIDEOID
  // - https://youtu.be/VIDEOID
  // - https://www.youtube.com/embed/VIDEOID
  // - https://www.youtube.com/shorts/VIDEOID
  try {
    const ytRegex = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
    const match = url.match(ytRegex);

    if (match && match[1]) {
      const id = match[1];
      const params = [];
      if (autoplay) params.push("autoplay=1");
      if (mute) params.push("mute=1");
      const qs = params.length ? `?${params.join("&")}` : "";
      return `https://www.youtube.com/embed/${id}${qs}`;
    }

    // If it's already an embed url or unknown, return as-is
    if (url.includes("youtube.com/embed") || url.includes("youtube-nocookie.com/embed")) {
      // optionally append params if requested
      const separator = url.includes("?") ? "&" : "?";
      const params = [];
      if (autoplay) params.push("autoplay=1");
      if (mute) params.push("mute=1");
      return params.length ? `${url}${separator}${params.join("&")}` : url;
    }

    return url;
  } catch (e) {
    return url;
  }
}
