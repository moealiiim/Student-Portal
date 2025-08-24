import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3 d-flex">
      <div className="card mb-4 flex-fill shadow-sm">
        <img src={course.image} className="card-img-top" alt={course.title} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{course.title}</h5>
          <p className="card-text text-muted mb-2">{course.short}</p>
          <p className="mb-3"><span className="badge text-bg-secondary">{course.credits} hp</span></p>
          <div className="mt-auto d-flex gap-2">
            <Link to={`/courses/${course.id}`} className="btn btn-primary w-100">Läs mer</Link>
          </div>
        </div>
      </div>
    </div>
  );
}