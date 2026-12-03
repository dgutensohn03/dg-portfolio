const basePath = process.env.NODE_ENV === "production" ? "/dg-portfolio" : "";

export function projectUrl(src: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(src)) return src;
  const clean = src.replace(/^\.\//, "").replace(/^\//, "").replace(/^dg-portfolio(?:\/|$)/, "");
  return basePath + "/" + clean;
}
