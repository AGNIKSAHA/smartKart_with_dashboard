import React from "react";
export default function Pagination({
  page,
  pages,
  onPageChange,
  maxButtons = 7,
}) {
  if (!pages || pages <= 1) return null;
  const half = Math.floor(maxButtons / 2);
  let start = Math.max(1, page - half);
  let end = Math.min(pages, start + maxButtons - 1);
  if (end - start + 1 < maxButtons) {
    start = Math.max(1, end - maxButtons + 1);
  }
  const pagesArr = [];
  for (let i = start; i <= end; i++) pagesArr.push(i);
  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      <button
        onClick={() => onPageChange(1)}
        disabled={page === 1}
        className="px-3 py-1 rounded bg-white border disabled:opacity-50"
      >
        First
      </button>
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="px-3 py-1 rounded bg-white border disabled:opacity-50"
      >
        Prev
      </button>
      {start > 1 && <span className="px-2 text-sm text-gray-600">...</span>}
      {pagesArr.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={`px-3 py-1 rounded ${
            p === page ? "bg-indigo-600 text-white" : "bg-white border"
          }`}
        >
          {p}
        </button>
      ))}
      {end < pages && <span className="px-2 text-sm text-gray-600">...</span>}
      <button
        onClick={() => onPageChange(Math.min(pages, page + 1))}
        disabled={page === pages}
        className="px-3 py-1 rounded bg-white border disabled:opacity-50"
      >
        Next
      </button>
      <button
        onClick={() => onPageChange(pages)}
        disabled={page === pages}
        className="px-3 py-1 rounded bg-white border disabled:opacity-50"
      >
        Last
      </button>
    </nav>
  );
}
