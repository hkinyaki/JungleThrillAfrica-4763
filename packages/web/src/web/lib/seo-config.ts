// Centralised SEO config. Single source of truth for the site origin and
// shared defaults used by the <Seo> component and the prerender/sitemap scripts.

export const SITE_ORIGIN = "https://junglethrill.africa";
export const SITE_NAME = "Jungle Thrill Africa";
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;
export const TWITTER_HANDLE = ""; // add @handle if/when one exists

/**
 * Positioning. Jungle Thrill Africa is the booking entity; Hugo Kinyaki is the
 * person travellers actually deal with. SITE_NAME stays short so the
 * " | Jungle Thrill Africa" title suffix keeps every page under the 60-char
 * SERP cap — the full tagline is used on the homepage, in OG copy and in
 * structured data instead.
 */
export const SITE_FOUNDER = "Hugo Kinyaki";
export const SITE_TAGLINE = `${SITE_NAME} — Your Personal Safari Insider by ${SITE_FOUNDER}`;

/** Public-facing contact points. */
export const CONTACT_EMAIL = "hugo@junglethrill.africa";
export const CONTACT_PHONE_DISPLAY = "+255 655 260 925";
export const CONTACT_PHONE_TEL = "+255655260925";
export const WHATSAPP_NUMBER = "255655260925";

/** Build a wa.me deep link with a prefilled first message. */
export function whatsappUrl(
  message = `Hi Hugo, I'm interested in planning a safari with ${SITE_NAME}.`
): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function canonicalFor(pathname: string): string {
  // Normalise: no trailing slash except root
  const clean = pathname.replace(/\/+$/, "");
  return `${SITE_ORIGIN}${clean === "" ? "/" : clean}`;
}
