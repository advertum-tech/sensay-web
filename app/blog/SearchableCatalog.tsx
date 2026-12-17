"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { BalancedCatalog } from "./BalancedCatalog";
import { searchArticles, type SearchEntry } from "./search";
import c from "./catalog.module.css";
import s from "./journal.module.css";

function Results({ index, query }: { index: SearchEntry[]; query: string }) {
  const matches = useMemo(() => searchArticles(index, query), [index, query]);
  const [limit, setLimit] = useState(20);
  return <>
    <p role="status" className={c.count}>
      {matches.length ? `${matches.length} ${matches.length === 1 ? "article" : "articles"} found`
        : "No articles found. Try a shorter search or a different app name."}
    </p>
    {matches.slice(0, limit).map(({ href, headline, topic, summary }) => (
      <article key={href}>
        <Link href={href} prefetch={false} aria-label={headline} className={c.result}>
          <div>
            <p className={s.kicker}>{topic}</p>
            <h2>{headline}</h2>
            <p>{summary}</p>
          </div>
          <span className={s.linkChevron} aria-hidden="true">›</span>
        </Link>
      </article>
    ))}
    {limit < matches.length && <button className={c.more} onClick={() => setLimit(limit + 20)}>Show more articles</button>}
  </>;
}

export function SearchableCatalog({ children, pageLabel }: { children: ReactNode; pageLabel?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const searching = Boolean(query.trim());

  // A fragment restores the search on Back without creating more indexable catalog URLs.
  useEffect(() => {
    function restore() {
      setQuery(new URLSearchParams(location.hash.slice(1)).get("q") ?? "");
    }
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);

  useEffect(() => {
    if (!searching || index || failed) return;
    const controller = new AbortController();
    fetch("/blog/search.json", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Index unavailable");
        return response.json();
      })
      .then(setIndex)
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [searching, index, failed]);

  function change(value: string) {
    setQuery(value);
    const url = new URL(location.href);
    url.hash = value.trim() ? new URLSearchParams({ q: value }).toString() : "";
    window.history.replaceState(null, "", url);
  }

  function clear() {
    change("");
    input.current?.focus();
  }

  return <BalancedCatalog pageLabel={searching ? undefined : pageLabel} search={
    <div role="search" className={c.search}>
      <FiSearch aria-hidden="true" size={19} />
      <input ref={input} type="search" autoComplete="off" placeholder="Search all articles"
        aria-label="Search all articles" value={query} onChange={event => change(event.target.value)}
        onKeyDown={event => { if (event.key === "Escape") clear(); }} />
      {query && <button type="button" onClick={clear} aria-label="Clear search"><FiX aria-hidden="true" size={19} /></button>}
    </div>
  }>
    {!searching ? children : index ? <Results index={index} query={query} key={query} />
      : failed ? <p role="alert">Couldn’t load the articles. <button className={c.retry} onClick={() => setFailed(false)}>Try again</button></p>
      : <p role="status">Searching…</p>}
  </BalancedCatalog>;
}
