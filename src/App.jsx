import { Routes, Route } from "react-router-dom";
import AppNavbar from "./components/AppNavbar.jsx";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import News from "./pages/News.jsx";
import Register from "./pages/Register.jsx";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/news" element={<News />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="mt-auto py-4 bg-light border-top">
        <div className="container d-flex flex-wrap gap-2 justify-content-between align-items-center">
          <span className="text-muted">© {new Date().getFullYear()} StudentPortal</span>
          <small className="text-muted">Byggd med React, React Router, Bootstrap & Material UI</small>
        </div>
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <main className="container py-5">
      <h2>Sidan hittades inte</h2>
      <p className="text-muted">Ledsen, vi kunde inte hitta sidan du sökte.</p>
    </main>
  );
}