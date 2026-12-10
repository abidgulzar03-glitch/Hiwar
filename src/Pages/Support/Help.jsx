import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
import HelpHero from "./HelpHero";
import HelpCategories from "./HelpCategories";
import HelpSearchResults from "./HelpSearchResult";
import PopularArticles from "./PopularArticles";
import HelpContact from "./HelpContact";
import { CATEGORY_IDS, articleHref, popularHref } from "./HelpData";
import "./Help.css";

const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064b-\u065f\u0670]/g, "")
    .replace(/[\u0625\u0623\u0622]/g, "\u0627");

export default function Help() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const q = query.trim();

  const articles = useMemo(() => {
    const list = [];

    CATEGORY_IDS.forEach((id) => {
      const catTitle = t(`help.categories.${id}.title`);
      const links = t(`help.categories.${id}.links`, {
        returnObjects: true,
      });

      links.forEach((title, i) => {
        list.push({
          title,
          category: catTitle,
          href: articleHref(id, i),
        });
      });
    });

    const popularItems = t("help.popular.items", {
      returnObjects: true,
    });

    popularItems.forEach((title, i) => {
      const href = popularHref(i);
      if (
        !list.some(
          (a) =>
            norm(a.title) === norm(title) ||
            (href !== "/help" && a.href === href),
        )
      ) {
        list.push({
          title,
          category: t("help.popular.title"),
          href,
        });
      }
    });

    return list;
  }, [t]);

  const results = useMemo(() => {
    if (!q) return [];

    const terms = norm(q)
      .split(/\s+/)
      .filter((w) => w.length > 2);

    if (!terms.length) terms.push(norm(q));

    return articles.filter((a) => {
      const hay = norm(`${a.title} ${a.category}`);
      return terms.some((w) => hay.includes(w));
    });
  }, [q, articles]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: 800,
      easing: "ease-out-quart",
      once: false,
      mirror: true,
      offset: 60,
      throttleDelay: 60,
      disable: reduceMotion,
    });
  }, []);

  // Categories <-> search results swap in and out: re-scan for data-aos
  useEffect(() => {
    AOS.refreshHard();
  }, [Boolean(q)]);

  return (
    <div className="help">
      <HelpHero query={query} onQuery={setQuery} />

      {q ? (
        <HelpSearchResults
          query={q}
          results={results}
          onClear={() => setQuery("")}
        />
      ) : (
        <HelpCategories />
      )}

      <PopularArticles />
      <HelpContact />
    </div>
  );
}
