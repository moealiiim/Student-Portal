import { useMemo, useState } from "react";
import { news } from "../data/news.js";
import NewsPost from "../components/NewsPost.jsx";

const PAGE_SIZE = 4;

export default function News() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return news
      .filter((n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const current = filtered.slice(start, start + PAGE_SIZE);

  const goto = (p) => setPage(Math.min(Math.max(1, p), totalPages));

  return (
    <main className="container py-4">
      <div className="d-flex flex-column flex-md-row align-items-md-center gap-3 mb-3">
        <h2 className="m-0">Nyheter</h2>
        <div className="ms-md-auto" style={{ maxWidth: 360 }}>
          <input
            type="search"
            className="form-control"
            placeholder="Sök bland nyheter…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            aria-label="Sök nyheter"
          />
        </div>
      </div>

      <div className="row g-3">
        {current.map((post) => (
          <div className="col-12 col-md-6 col-lg-4" key={post.id}>
            <NewsPost post={post} />
          </div>
        ))}
        {current.length === 0 && <p className="text-muted">Inga inlägg matchar din sökning.</p>}
      </div>

      <nav className="d-flex justify-content-center mt-4" aria-label="Pagination">
        <ul className="pagination">
          <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => goto(page - 1)} aria-label="Föregående">«</button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <li key={p} className={`page-item ${p === page ? "active" : ""}`}>
              <button className="page-link" onClick={() => goto(p)}>{p}</button>
            </li>
          ))}
          <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => goto(page + 1)} aria-label="Nästa">»</button>
          </li>
        </ul>
      </nav>
    </main>
  );
}