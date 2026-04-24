export const getImage = (url?: string, fallback?: string): string => {
  if (!url || url.trim() === "") {
    return fallback || ""; 
  }

  const baseURL = import.meta.env.VITE_IMAGE_URL;
  if (url.startsWith("http")) {
    return url;
  } else {
    return `${baseURL}${url}`;
  }
};
