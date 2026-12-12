export default function sitemap() {
  const base = "https://example.com";
  return ["", "/menu", "/on-tap", "/events", "/shop", "/book", "/about", "/contact"].map((p) => ({
    url: base + p,
    lastModified: new Date(),
  }));
}