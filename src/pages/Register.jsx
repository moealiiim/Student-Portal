import RegisterForm from "../components/RegisterForm.jsx";
import { courses } from "../data/courses.js";

export default function Register() {
  return (
    <main className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="mb-3">Registrera dig</h2>
              <p className="text-muted">Fyll i dina uppgifter och välj en kurs.</p>
              <RegisterForm courses={courses} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}