export const CATEGORY_IDS = [
  "start",
  "earbuds",
  "languages",
  "offline",
  "billing",
  "privacy",
];

export const CATEGORY_ICONS = {
  start: "sparkles",
  earbuds: "headphones",
  languages: "languages",
  offline: "cloud",
  billing: "creditCard",
  privacy: "shieldCheck",
};

export const categoryHref = (id) => `/help/${id}`;

export const ARTICLE_SLUGS = {
  start: [],
  earbuds: ["pairing"],
  languages: [],
  offline: [],
  billing: [],
  privacy: [],
};

export const articleHref = (id, i) => {
  const slug = ARTICLE_SLUGS[id]?.[i];
  return slug ? `/help/${id}/${slug}` : categoryHref(id);
};

export const POPULAR_ARTICLES = [{ category: "earbuds", slug: "pairing" }];

export const popularHref = (i) => {
  const a = POPULAR_ARTICLES[i];
  return a ? `/help/${a.category}/${a.slug}` : "/help";
};

export const CONTACT = {
  chat: "#chat",
  whatsapp: "https://wa.me/123456789",
  email: "email@123.com",
};
