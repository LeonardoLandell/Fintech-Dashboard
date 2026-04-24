import Link from "next/link";
import "./home.css";

export default function Home() {
  return (
    <main className="home-container fade-in">
      <h1 className="home-title">Fintech Dashboard</h1>
      <p className="home-subtitle">
        Visualize seu desempenho atual e explore projeções futuras de
        investimento.
      </p>

      <div className="home-grid">
        <div className="home-card">
          <h2>Desempenho Atual</h2>
          <p>Acompanhe seus ativos e produtividade em tempo real.</p>
          <Link href="/dashboard-atual" className="home-button">
            Ver Agora
          </Link>
        </div>

        <div className="home-card">
          <h2>Projeções Futuras</h2>
          <p>Simule cenários conservadores, moderados e agressivos.</p>
          <Link href="/dashboard-futuro" className="home-button">
            Explorar
          </Link>
        </div>
      </div>

      <footer className="home-footer">
        <p>
          © 2026 Fintech Dashboard |{" "}
          <a href="https://github.com/LeonardoLandell/Fintech-Dashboard">
            GitHub
          </a>
        </p>
      </footer>
    </main>
  );
}
