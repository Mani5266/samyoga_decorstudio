export const site = {
  name: "Samyoga Events & Decor",
  shortName: "Samyoga",
  positioning: "Traditional Telugu decor, done grand - Hyderabad and Karimnagar.",
  instagram: "https://www.instagram.com/samyoga_decorstudio/",
  instagramHandle: "@samyoga_decorstudio",
  cities: ["Hyderabad", "Karimnagar"],
  whatsappNumber: "917702743750",
  phoneNumber: "",
  siteUrl: "",
  logoSrc: "/images/logo-white.webp",
  logoAlt: "Samyoga Events & Decor",
  tagline: "",
  googleReviewUrl: "",
  googleReviewsEnabled: false,
  replyPromise: "",
  transformationVideo: "",
  transformationVideoPoster: "",
  transformationCaptions: "",
  setupIncluded: null as boolean | null,
  karimnagarTravelPolicy: "",
  hyderabadAreas: [] as string[],
  karimnagarAreas: [] as string[],
  founderTeam: [] as { name: string; role: string; photo?: string }[],
  ga4Id: "",
  metaPixelId: "",
  utm: {
    instagramBio: "?utm_source=instagram&utm_medium=bio",
    instagramPost: "?utm_source=instagram&utm_medium=post",
    googleBusiness: "?utm_source=google&utm_medium=gbp",
    wedmegood: "?utm_source=wedmegood&utm_medium=profile",
  },
};

export function waLink(message: string) {
  const number = site.whatsappNumber.replace(/\D/g, "");
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function callHref() {
  const number = site.phoneNumber.replace(/[^\d+]/g, "");
  return number ? `tel:${number}` : null;
}

export function utmUrl(path = "", suffix = "") {
  if (!site.siteUrl || !suffix) return null;
  return `${site.siteUrl.replace(/\/$/, "")}${path}${suffix}`;
}

export const genericWhatsApp =
  "Hi Samyoga, I want decor for my event. Please share details and price.";
