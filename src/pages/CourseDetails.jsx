import { useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { courses } from "../data/courses.js";
import RegisterDialog from "../components/RegisterDialog.jsx";

export default function CourseDetails() {
  const { id } = useParams();
  const course = useMemo(() => courses.find((c) => c.id === id), [id]);
  const [open, setOpen] = useState(false);

  if (!course) return (
    <main className="container py-5">
      <h2>Kurs hittades inte</h2>
      <p className="text-muted">Kontrollera länken och försök igen.</p>
    </main>
  );

  return (
    <main className="container py-4">
      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <img src={course.image} alt={course.title} className="img-fluid rounded shadow-sm" />
        </div>
        <div className="col-12 col-lg-6">
          <h2 className="mb-2">{course.title}</h2>
          <p className="text-muted mb-2">Kategori: {course.category}</p>
          <p><span className="badge text-bg-secondary">{course.credits} hp</span></p>
          <p className="lead">{course.description}</p>
          <div className="d-flex gap-2 mt-4">
            <button className="btn btn-primary btn-lg" onClick={() => setOpen(true)}>Registrera dig</button>
            <a href="/courses" className="btn btn-outline-secondary btn-lg">Tillbaka till kurser</a>
          </div>
        </div>
      </div>

      <RegisterDialog open={open} onClose={() => setOpen(false)} courses={courses} defaultCourseId={course.id} />
    </main>
  );
}