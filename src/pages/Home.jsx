import { Link } from "react-router-dom";

export default function Home() {
  return (
    <header className="py-5 bg-light border-bottom">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-7">
            <h1 className="display-5 fw-bold">Välkommen till StudentPortal</h1>
            <p className="lead mb-4">
              Hitta kurser, läs senaste nyheterna och registrera dig snabbt via vårt snygga Material UI-formulär.
            </p>
            <div className="d-flex gap-3">
              <Link to="/courses" className="btn btn-primary btn-lg">Utforska kurser</Link>
              <Link to="/news" className="btn btn-outline-secondary btn-lg">Läs nyheter</Link>
            </div>
          </div>
          <div className="col-12 col-lg-5 text-center">
            <img
              alt="Studenter som pluggar"
              className="img-fluid rounded shadow-sm"
              src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop"
            />
          </div>
        </div>
      </div>
    </header>
  );
}