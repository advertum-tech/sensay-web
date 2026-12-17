import { FiChevronDown, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { catalogPath } from "./content";
import s from "./pagination.module.css";

type Props = { page: number; pages: number };

// Keep seven positions, expanding the visible range at either end of the catalog.
function pageSlots(page: number, last: number) {
  if (last <= 7) return Array.from({ length: last }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, null, last];
  if (page >= last - 3) return [1, null, last - 4, last - 3, last - 2, last - 1, last];
  return [1, null, page - 1, page, page + 1, null, last];
}

export function CatalogPagination({ page, pages }: Props) {
  if (pages <= 1) return null;

  // Native links start a new list at the top and let Back restore the previous scroll position.
  function numberLink(n: number) {
    return (
      <a href={catalogPath(n)} className={s.number}
        aria-label={n === pages ? `Page ${n}, last page` : `Page ${n}`}
        aria-current={n === page ? "page" : undefined}>
        {n}
      </a>
    );
  }

  return <>
    <nav className={s.pagination} id="pagination" aria-label="Article pages">
      {page > 1 && (
        <a className={s.previous} href={catalogPath(page - 1)} rel="prev" aria-label="Previous page">
          <FiChevronLeft aria-hidden="true" size={20} /><span>Previous</span>
        </a>
      )}
      <ul className={s.numbers}>
        {pageSlots(page, pages).map((n, i) => n === null
          ? <li className={s.gap} aria-hidden="true" key={`gap-${i}`}>…</li>
          : <li key={n}>{numberLink(n)}</li>)}
      </ul>
      <button type="button" className={s.choose} popoverTarget="catalog-pages">
        Page {page} of {pages} <FiChevronDown aria-hidden="true" size={18} />
      </button>
      {page < pages && (
        <a className={s.next} href={catalogPath(page + 1)} rel="next" aria-label="Next page">
          <span>Next</span><FiChevronRight aria-hidden="true" size={20} />
        </a>
      )}
    </nav>
    <div id="catalog-pages" popover="auto" className={s.picker} role="group" aria-label="Go to page">
      <div className={s.pickerTitle}>
        Go to page
        <button type="button" popoverTarget="catalog-pages" popoverTargetAction="hide" aria-label="Close page picker">
          <FiX aria-hidden="true" size={20} />
        </button>
      </div>
      <ul>{Array.from({ length: pages }, (_, i) => <li key={i}>{numberLink(i + 1)}</li>)}</ul>
    </div>
  </>;
}
