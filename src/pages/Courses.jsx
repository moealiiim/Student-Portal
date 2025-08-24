import { useMemo, useState } from "react";
import { courses } from "../data/courses.js";
import CourseCard from "../components/CourseCard.jsx";

export default function Courses() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return courses.filter(
      (c) => c.title.toLowerCase().includes(q) || c.short.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="container py-4">
      <div className="d-flex flex-column flex-md-row align-items-md-center gap-3 mb-3">
        <h2 className="m-0">Kurser</h2>
        <div className="ms-md-auto" style={{ maxWidth: 360 }}>
          <input
            type="search"
            className="form-control"
            placeholder="Sök kurs, t.ex. React eller UX…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Sök kurser"
          />
        </div>
      </div>

      <div className="row">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
        {filtered.length === 0 && (
          <p className="text-muted">Inga kurser matchar din sökning.</p>
        )}
      </div>
    </main>
  );
}