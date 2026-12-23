import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import HelpHero from "./HelpHero";
import HelpCategories from "./HelpCategories";
import HelpSearchResults from "./HelpSearchResult";
import PopularArticles from "./PopularArticles";
import HelpContact from "./HelpContact";
import { CATEGORY_IDS, articleHref, popularHref } from "./HelpData";
import "./Help.css";

const norm = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064b-\u065f\u0670]/g, "")
    .replace(/[\u0625\u0623\u0622]/g, "\u0627");

export default function Help() {
  const { t } = useTranslation();
  const location = useLocation();

  const [query, setQuery] = useState("");

  const q = query.trim();
  const hasQuery = Boolean(q);

  const articles = useMemo(() => {
    const list = [];

    CATEGORY_IDS.forEach((id) => {
      const catTitle = t(`help.categories.${id}.title`);

      const links = t(`help.categories.${id}.links`, {
        returnObjects: true,
      });

      if (!Array.isArray(links)) return;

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

    if (Array.isArray(popularItems)) {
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
    }

    return list;
  }, [t]);

  const results = useMemo(() => {
    if (!q) return [];

    const terms = norm(q)
      .split(/\s+/)
      .filter((word) => word.length > 2);

    if (!terms.length) terms.push(norm(q));

    return articles.filter((article) => {
      const haystack = norm(`${article.title} ${article.category}`);

      return terms.some((word) => haystack.includes(word));
    });
  }, [q, articles]);

  useEffect(() => {
    AOS.refreshHard();
  }, [hasQuery]);

  useEffect(() => {
    const scrollToTarget = () => {
      const hash = location.hash;

      if (!hash) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });

        return;
      }

      const id = decodeURIComponent(hash.slice(1));
      const element = document.getElementById(id);

      if (!element) return;

      const navbar = document.querySelector(".navbar");
      const navbarHeight = navbar?.getBoundingClientRect().height ?? 0;

      const top =
        element.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight -
        20;

      window.scrollTo({
        top,
        left: 0,
        behavior: "smooth",
      });
    };

    const timer = window.setTimeout(() => {
      requestAnimationFrame(() => {
        scrollToTarget();
      });
    }, 300);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return (
    <div className="help">
      <HelpHero query={query} onQuery={setQuery} />

      {hasQuery ? (
        <HelpSearchResults
          query={q}
          results={results}
          onClear={() => setQuery("")}
        />
      ) : (
        <HelpCategories />
      )}

      {!hasQuery && <PopularArticles />}

      <HelpContact />
    </div>
  );
}
